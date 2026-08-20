import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ContentItem {
  content_id: string;
  title: string;
  content_type: string;
  image_url?: string;
  description?: string;
  genre?: string[];
  language?: string;
  release_date?: string;
}

// HTML escape function to prevent XSS in emails
const escapeHtml = (text: string): string => {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

// Input validation for content
const validateContent = (content: any): { valid: boolean; error?: string; sanitized?: ContentItem } => {
  if (!content || typeof content !== 'object') {
    return { valid: false, error: 'Content must be an object' };
  }

  if (!content.content_id || typeof content.content_id !== 'string') {
    return { valid: false, error: 'content_id is required and must be a string' };
  }
  if (content.content_id.length > 100) {
    return { valid: false, error: 'content_id must be 100 characters or less' };
  }

  if (!content.title || typeof content.title !== 'string') {
    return { valid: false, error: 'title is required and must be a string' };
  }
  if (content.title.length > 200) {
    return { valid: false, error: 'title must be 200 characters or less' };
  }

  const validContentTypes = ['movie', 'show', 'stream', 'anime'];
  const contentType = content.content_type || 'movie';
  if (!validContentTypes.includes(contentType)) {
    return { valid: false, error: 'content_type must be one of: movie, show, stream, anime' };
  }

  if (content.description && (typeof content.description !== 'string' || content.description.length > 1000)) {
    return { valid: false, error: 'description must be a string of 1000 characters or less' };
  }

  if (content.language && (typeof content.language !== 'string' || content.language.length > 50)) {
    return { valid: false, error: 'language must be a string of 50 characters or less' };
  }

  if (content.genre) {
    if (!Array.isArray(content.genre) || content.genre.length > 10) {
      return { valid: false, error: 'genre must be an array with at most 10 items' };
    }
    for (const g of content.genre) {
      if (typeof g !== 'string' || g.length > 50) {
        return { valid: false, error: 'each genre must be a string of 50 characters or less' };
      }
    }
  }

  if (content.image_url && typeof content.image_url !== 'string') {
    return { valid: false, error: 'image_url must be a string' };
  }

  if (content.release_date && typeof content.release_date !== 'string') {
    return { valid: false, error: 'release_date must be a string' };
  }

  return {
    valid: true,
    sanitized: {
      content_id: content.content_id.trim(),
      title: content.title.trim(),
      content_type: contentType,
      image_url: content.image_url?.trim(),
      description: content.description?.trim(),
      genre: content.genre?.map((g: string) => g.trim()),
      language: content.language?.trim(),
      release_date: content.release_date?.trim(),
    }
  };
};

const sendEmail = async (to: string, subject: string, html: string) => {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: "Movie Time <onboarding@resend.dev>",
      to: [to],
      subject,
      html,
    }),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`Failed to send email: ${error}`);
  }

  return res.json();
};

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Authentication check - require service role or admin authorization
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      console.log("Missing authorization header");
      return new Response(
        JSON.stringify({ error: 'Authentication required' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    
    // Create client with user's auth to verify identity
    const userSupabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } }
    });
    
    const { data: { user }, error: authError } = await userSupabase.auth.getUser();
    if (authError || !user) {
      console.log("Invalid authentication:", authError?.message);
      return new Response(
        JSON.stringify({ error: 'Invalid authentication' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log("Authenticated user:", user.id);

    // Use service role client for database operations
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    let requestBody;
    try {
      requestBody = await req.json();
    } catch {
      return new Response(
        JSON.stringify({ error: 'Invalid JSON body' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { content } = requestBody;
    
    // Validate input
    const validation = validateContent(content);
    if (!validation.valid) {
      console.log("Validation error:", validation.error);
      return new Response(
        JSON.stringify({ error: validation.error }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const sanitizedContent = validation.sanitized!;
    console.log("Received new content notification request:", sanitizedContent);

    // Check if this content already exists
    const { data: existingContent } = await supabase
      .from("content_items")
      .select("id, notified_at")
      .eq("content_id", sanitizedContent.content_id)
      .maybeSingle();

    // Insert or update content item
    const { error: upsertError } = await supabase
      .from("content_items")
      .upsert({
        content_id: sanitizedContent.content_id,
        title: sanitizedContent.title,
        content_type: sanitizedContent.content_type,
        image_url: sanitizedContent.image_url,
        description: sanitizedContent.description,
        genre: sanitizedContent.genre,
        language: sanitizedContent.language,
        release_date: sanitizedContent.release_date,
      }, { onConflict: "content_id" });

    if (upsertError) {
      console.error("Error upserting content:", upsertError);
      throw upsertError;
    }

    // Skip notification if already notified
    if (existingContent?.notified_at) {
      console.log("Content already notified, skipping email");
      return new Response(
        JSON.stringify({ message: "Content already notified", skipped: true }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get all active subscribers for this content type
    const { data: subscribers, error: subscribersError } = await supabase
      .from("email_subscriptions")
      .select("email")
      .eq("is_active", true)
      .contains("subscribed_types", [sanitizedContent.content_type]);

    if (subscribersError) {
      console.error("Error fetching subscribers:", subscribersError);
      throw subscribersError;
    }

    console.log(`Found ${subscribers?.length || 0} subscribers for ${sanitizedContent.content_type}`);

    if (!subscribers || subscribers.length === 0) {
      // Mark as notified even if no subscribers
      await supabase
        .from("content_items")
        .update({ notified_at: new Date().toISOString() })
        .eq("content_id", sanitizedContent.content_id);

      return new Response(
        JSON.stringify({ message: "No subscribers found", emailsSent: 0 }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Send emails to all subscribers - escape HTML to prevent XSS
    const safeTitle = escapeHtml(sanitizedContent.title);
    const safeDescription = escapeHtml(sanitizedContent.description || '');
    const safeLanguage = escapeHtml(sanitizedContent.language || '');
    const contentTypeLabel = sanitizedContent.content_type.charAt(0).toUpperCase() + sanitizedContent.content_type.slice(1);
    const genreText = sanitizedContent.genre?.map(g => escapeHtml(g)).join(", ") || "Various";
    
    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #1a1a2e; }
          .container { max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); border-radius: 12px; overflow: hidden; }
          .header { background: linear-gradient(135deg, #e94560 0%, #ff6b6b 100%); padding: 30px 20px; text-align: center; }
          .header h1 { color: white; margin: 0; font-size: 28px; }
          .content { padding: 30px 20px; color: #ffffff; }
          .movie-card { background: rgba(255,255,255,0.1); border-radius: 12px; padding: 20px; margin: 20px 0; }
          .movie-title { font-size: 24px; color: #e94560; margin-bottom: 10px; }
          .movie-meta { color: #b8b8b8; font-size: 14px; margin-bottom: 15px; }
          .movie-desc { color: #d0d0d0; line-height: 1.6; }
          .cta-button { display: inline-block; background: linear-gradient(135deg, #e94560 0%, #ff6b6b 100%); color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; margin-top: 20px; }
          .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎬 Movie Time</h1>
          </div>
          <div class="content">
            <p>Hey there, movie lover! 👋</p>
            <p>Great news! A new <strong>${contentTypeLabel.toLowerCase()}</strong> has been added to Movie Time!</p>
            
            <div class="movie-card">
              <div class="movie-title">${safeTitle}</div>
              <div class="movie-meta">
                📽️ ${contentTypeLabel} • 🎭 ${genreText} ${safeLanguage ? `• 🌐 ${safeLanguage}` : ""}
              </div>
              ${safeDescription ? `<div class="movie-desc">${safeDescription}</div>` : ""}
            </div>
            
            <p>Don't miss out on this exciting new addition!</p>
            
            <center>
              <a href="https://movietime.lovable.app" class="cta-button">
                Watch Now 🍿
              </a>
            </center>
          </div>
          <div class="footer">
            <p>You're receiving this because you subscribed to Movie Time notifications.</p>
            <p>© 2024 Movie Time. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const emailPromises = subscribers.map(async (subscriber) => {
      try {
        const result = await sendEmail(
          subscriber.email,
          `🎬 New ${contentTypeLabel} Added: ${safeTitle}`,
          emailHtml
        );
        console.log(`Email sent to ${subscriber.email}:`, result);
        return { email: subscriber.email, success: true };
      } catch (err) {
        console.error(`Failed to send email to ${subscriber.email}:`, err);
        return { email: subscriber.email, success: false, error: err };
      }
    });

    const results = await Promise.all(emailPromises);
    const successCount = results.filter((r) => r.success).length;

    // Mark content as notified
    await supabase
      .from("content_items")
      .update({ notified_at: new Date().toISOString() })
      .eq("content_id", sanitizedContent.content_id);

    console.log(`Successfully sent ${successCount}/${subscribers.length} emails`);

    return new Response(
      JSON.stringify({ 
        message: "Notifications sent", 
        emailsSent: successCount,
        totalSubscribers: subscribers.length
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error: any) {
    console.error("Error in send-content-notification function:", error);
    return new Response(
      JSON.stringify({ error: "An error occurred processing your request" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
};

serve(handler);
