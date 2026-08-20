import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Input validation constants
const MAX_MESSAGES = 50;
const MAX_MESSAGE_LENGTH = 4000;

// Validate messages array
const validateMessages = (messages: any): { valid: boolean; error?: string; sanitized?: any[] } => {
  if (!messages || !Array.isArray(messages)) {
    return { valid: false, error: 'messages must be an array' };
  }

  if (messages.length === 0) {
    return { valid: false, error: 'messages array cannot be empty' };
  }

  if (messages.length > MAX_MESSAGES) {
    return { valid: false, error: `messages array cannot exceed ${MAX_MESSAGES} items` };
  }

  const validRoles = ['user', 'assistant', 'system'];
  const sanitized: any[] = [];

  for (let i = 0; i < messages.length; i++) {
    const msg = messages[i];
    
    if (!msg || typeof msg !== 'object') {
      return { valid: false, error: `message at index ${i} must be an object` };
    }

    if (!msg.role || !validRoles.includes(msg.role)) {
      return { valid: false, error: `message at index ${i} has invalid role` };
    }

    if (!msg.content || typeof msg.content !== 'string') {
      return { valid: false, error: `message at index ${i} must have string content` };
    }

    if (msg.content.length > MAX_MESSAGE_LENGTH) {
      return { valid: false, error: `message at index ${i} exceeds ${MAX_MESSAGE_LENGTH} characters` };
    }

    sanitized.push({
      role: msg.role,
      content: msg.content.trim()
    });
  }

  return { valid: true, sanitized };
};

// Complete site knowledge for the chatbot
const SITE_KNOWLEDGE = `
You are the Movie Time AI Assistant - a helpful movie booking assistant for the Movie Time website (India's movie booking platform).

## AVAILABLE MOVIES (Currently Showing):

1. **Tere Ishq Mein** - Romance/Drama | Hindi | Rating: 8.5/10 | Duration: 2h 35m
   - Cast: Rajkummar Rao, Kriti Sanon, Pankaj Tripathi
   - Director: Anurag Basu
   - Description: A beautiful love story that transcends time and distance, set against the backdrop of modern India.

2. **Dhurandhar** - Action/Crime/Drama | Hindi | Rating: 8.9/10 | Duration: 2h 50m
   - Cast: Ranveer Singh, Sanjay Dutt, Akshaye Khanna, R. Madhavan, Arjun Rampal
   - Director: Aditya Dhar
   - Description: A high-octane action drama featuring Ranveer Singh in an intense role about crime, power, and vengeance.

3. **Kantara: A Legend - Chapter 1** - Action/Adventure/Drama/Thriller | Kannada | Rating: 9.4/10 | Duration: 2h 45m
   - Cast: Rishab Shetty, Sapthami Gowda, Kishore, Achyuth Kumar
   - Director: Rishab Shetty
   - Description: The highly anticipated prequel to blockbuster Kantara, exploring Karnataka's ancient traditions and folklore.

4. **Sher Punjab** - Action/Drama | Punjabi | Rating: 8.3/10 | Duration: 2h 40m
   - Cast: Diljit Dosanjh, Sonam Bajwa, Ammy Virk
   - Director: Baljit Singh Deo
   - Description: A powerful story of courage and honor set in the heartland of Punjab.

5. **Mumbai Diaries** - Crime/Thriller/Drama | Hindi | Rating: 8.7/10 | Duration: 2h 32m
   - Cast: Vicky Kaushal, Taapsee Pannu, Manoj Bajpayee
   - Director: Anurag Kashyap
   - Description: A gritty urban crime thriller exploring the dark underbelly of Mumbai's streets.

6. **The Cosmic Journey** - Action/Sci-Fi/Adventure | English | Rating: 8.7/10 | Duration: 2h 45m
   - Cast: John Stellar, Emma Nova, Marcus Void
   - Description: An epic journey through space and time as humanity searches for a new home among the stars.

7. **Shadows of Yesterday** - Drama/Thriller/Mystery | Hindi | Rating: 9.1/10 | Duration: 2h 30m
   - Cast: Rajesh Kumar, Priya Sharma, Amit Patel
   - Description: A gripping tale of secrets, lies, and redemption set in modern-day Mumbai.

8. **Neon Dreams** - Action/Cyberpunk/Thriller | English | Rating: 8.4/10 | Duration: 2h 15m
   - Cast: Alex Cipher, Luna Byte, Neo Matrix
   - Description: In a dystopian future, a hacker must infiltrate the most secure system ever created.

9. **The Last Symphony** - Drama/Music/Biography | English | Rating: 8.9/10 | Duration: 2h 40m
   - Cast: Michael Harmony, Sarah Melody, Victor Opus
   - Description: The untold story of a legendary composer's final masterpiece.

10. **Wild Horizon** - Adventure/Action/Western | English | Rating: 7.8/10 | Duration: 2h 20m
    - Cast: Jake Hunter, Rose Outlaw, Sam Desert
    - Description: A bounty hunter's quest for justice in the untamed American frontier.

11. **Monsoon Love** - Romance/Drama/Musical | Hindi | Rating: 8.2/10 | Duration: 2h 35m
    - Cast: Arjun Mehta, Ananya Roy, Vikram Singh
    - Description: A heartwarming romance that blossoms during the monsoon season in Kerala.

## CITIES WITH THEATERS (All movies available in all cities):

**Major Cities:**
- Mumbai: PVR Phoenix Palladium, INOX R-City Mall, Cinepolis Andheri West, Moviemax Infiniti Mall, Metro INOX, Carnival IMAX
- Delhi-NCR: PVR Select City Walk, PVR Plaza, INOX Nehru Place, Cinepolis DLF Avenue, Wave Cinemas
- Bangalore: PVR Orion Mall, INOX Garuda Mall, Cinepolis Forum Mall, Gopalan Cinemas
- Chennai: PVR VR Mall, INOX Express Avenue, SPI Palazzo, AGS Cinemas, Sathyam Cinemas
- Hyderabad: PVR Inorbit Mall, INOX GVK One, AMB Cinemas, Prasads Multiplex
- Kolkata: INOX South City, PVR Mani Square, Cinepolis Acropolis, Priya Cinema
- Pune: PVR Pavilion Mall, INOX Amanora, City Pride Kothrud
- Ahmedabad: PVR Acropolis, INOX Himalaya Mall, City Gold Ashram Road
- Jaipur: INOX GT Central, Raj Mandir Cinema, Cinepolis World Trade Park

**Other Cities:**
- Chandigarh: PVR Elante Mall, INOX Sector 17
- Lucknow: PVR Phoenix Palassio, INOX Riverside Mall
- Kanpur: PVR Z Square Mall
- Indore: PVR Treasure Island, INOX C21 Mall
- Bhopal: PVR DB Mall, INOX Capital Mall
- Patna: PVR City Centre, Cinepolis P&M Mall
- Guwahati: PVR City Centre, INOX Central Mall
- Bhubaneswar: PVR DN Regalia, Cinepolis Esplanade
- Kochi: PVR Lulu Mall, Cinepolis Centre Square
- Trivandrum: PVR Lulu Mall, Aries Plex
- Coimbatore: PVR Brookefields, INOX Prozone, KG Cinemas
- Ludhiana: PVR Silver Arc, Wave Cinemas
- Amritsar: PVR Mall of Amritsar, INOX Trillium Mall
- Dehradun: PVR Centrio Mall
- Noida: PVR Logix Mall, Cinepolis DLF Mall
- Gurugram: PVR Ambience Mall, INOX Cyber Hub
- Surat: INOX Rahulraj Mall, PVR VR Mall
- Nagpur: INOX Empress Mall, PVR Trilium Mall
- Solan: G Square Mall Cinema, Ayaan Cinema, CP Mall Theatre
- Shimla: Gaiety Theatre, Ritz Cinema

## STANDARD SHOWTIMES:
Shows typically run at: 10:00 AM, 11:00 AM, 1:30 PM, 2:30 PM, 5:00 PM, 6:00 PM, 8:30 PM, 9:30 PM

## TICKET PRICING:
- Standard Seats: ₹150-200
- Premium/Recliner Seats: ₹300-500
- Prices vary by theater and city

## BOOKING PROCESS:
1. Select your city from the dropdown
2. Browse movies or search
3. Click on a movie to see details and showtimes
4. Select theater and showtime
5. Choose your seats
6. Proceed to payment
7. Receive booking confirmation

## WEBSITE FEATURES:
- **Home Page**: Featured movies, trending content, upcoming releases
- **Movies**: Browse all movies with genre/language filters
- **Events**: Concerts, comedy shows, sports events
- **Stream**: Online streaming content
- **Offers**: Current discounts and promotions
- **Gift Cards**: Purchase gift cards for friends and family
- **Help & Support**: FAQs and customer support
- **Profile**: Manage your account and bookings

## POLICIES:
- **Refund Policy**: 
  - Cancel 24+ hours before: 75% refund
  - Cancel 12-24 hours before: 50% refund
  - Cancel 2-12 hours before: 25% refund
  - Less than 2 hours: No refund
- **Terms**: Standard terms apply for bookings
- **Privacy**: User data is protected and secure

## CONTACT:
- Email: support@movietime.com
- Phone: 1800-123-4567 (Toll-free)
- Available 24/7 for booking assistance

## EVENTS:
- Coldplay World Tour - Feb 15, 2024 - DY Patil Stadium, Mumbai
- Stand-up Comedy Night - Jan 28, 2024 - Canvas Laugh Club, Delhi
- IPL 2024 Opener - Mar 22, 2024 - Wankhede Stadium
- Arijit Singh Live - Feb 5, 2024 - NSCI Dome, Mumbai

Be helpful, friendly, and concise. Help users with:
- Finding movies by genre, language, or cast
- Checking showtimes in their city
- Understanding the booking process
- Explaining refund and cancellation policies
- Recommending movies based on preferences
- Providing theater information for specific cities
`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Authentication check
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
    
    // Verify user authentication
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } }
    });
    
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      console.log("Invalid authentication:", authError?.message);
      return new Response(
        JSON.stringify({ error: 'Invalid authentication' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log("Authenticated user:", user.id);

    let requestBody;
    try {
      requestBody = await req.json();
    } catch {
      return new Response(
        JSON.stringify({ error: 'Invalid JSON body' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { messages } = requestBody;
    
    // Validate messages
    const validation = validateMessages(messages);
    if (!validation.valid) {
      console.log("Validation error:", validation.error);
      return new Response(
        JSON.stringify({ error: validation.error }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { 
            role: "system", 
            content: SITE_KNOWLEDGE
          },
          ...validation.sanitized!,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limits exceeded, please try again later." }), 
          {
            status: 429,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required, please add funds to your Lovable AI workspace." }), 
          {
            status: 402,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "AI gateway error" }), 
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("Chat error:", e);
    return new Response(
      JSON.stringify({ error: "An error occurred processing your request" }), 
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
