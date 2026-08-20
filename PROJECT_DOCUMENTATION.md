# 🎬 CineBook - Movie Ticket Booking Platform

## Complete Project Documentation

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Architecture](#project-architecture)
4. [Frontend Modules](#frontend-modules)
5. [Backend Services](#backend-services)
6. [Database Schema](#database-schema)
7. [File Structure](#file-structure)
8. [Features Explanation](#features-explanation)
9. [How It Works](#how-it-works)

---

## 🎯 Project Overview

**CineBook** is a full-stack movie ticket booking web application that allows users to:
- Browse movies currently playing in theaters
- Search for movies, events, and shows
- Select their city (with automatic location detection)
- View movie details, cast, and reviews
- Book tickets by selecting seats
- Manage their profile and booking history
- Stream content online
- Receive notifications about new releases

---

## 🛠️ Technology Stack

### **Frontend (What users see and interact with)**

| Technology | Purpose | Language |
|------------|---------|----------|
| **React 18** | UI Library for building user interfaces | JavaScript/TypeScript |
| **TypeScript** | Adds type safety to JavaScript | TypeScript |
| **Vite** | Fast build tool and development server | JavaScript |
| **Tailwind CSS** | Utility-first CSS framework for styling | CSS |
| **Shadcn/UI** | Pre-built accessible UI components | TypeScript |
| **React Router DOM** | Navigation between pages | TypeScript |
| **TanStack Query** | Server state management & data fetching | TypeScript |
| **Lucide React** | Beautiful icon library | TypeScript |
| **Framer Motion** | Animations (via Tailwind Animate) | TypeScript |

### **Backend (Server-side logic)**

| Technology | Purpose | Language |
|------------|---------|----------|
| **Supabase Edge Functions** | Serverless functions for API endpoints | TypeScript/Deno |
| **Supabase Auth** | User authentication (email, phone, OTP) | - |
| **Supabase Realtime** | Real-time updates and notifications | - |

### **Database**

| Technology | Purpose | Language |
|------------|---------|----------|
| **PostgreSQL** | Relational database (via Supabase) | SQL |
| **Supabase** | Backend-as-a-Service platform | - |

### **AI Services**

| Technology | Purpose |
|------------|---------|
| **OpenAI API** | Voice transcription (speech-to-text) |
| **Lovable AI Gateway** | AI chatbot for user assistance |
| **Resend** | Email notifications to subscribers |

---

## 🏗️ Project Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER BROWSER                              │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                    REACT FRONTEND                        │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │    │
│  │  │  Pages   │ │Components│ │  Hooks   │ │ Contexts │   │    │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │    │
│  └─────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     SUPABASE (BACKEND)                           │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────────────┐    │
│  │   Database   │ │     Auth     │ │   Edge Functions     │    │
│  │ (PostgreSQL) │ │   Service    │ │  (Serverless APIs)   │    │
│  └──────────────┘ └──────────────┘ └──────────────────────┘    │
│  ┌──────────────┐ ┌──────────────┐                              │
│  │   Storage    │ │   Realtime   │                              │
│  │   (Files)    │ │ (WebSocket)  │                              │
│  └──────────────┘ └──────────────┘                              │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📁 Frontend Modules

### 1. **Pages** (`src/pages/`)

| File | Purpose | Features |
|------|---------|----------|
| `Home.tsx` | Main landing page | Hero banner, movie carousel, events section, streaming content |
| `Movies.tsx` | Browse all movies | Movie grid, filtering, search |
| `MovieDetail.tsx` | Individual movie page | Movie info, cast, reviews, theater selection, showtimes |
| `Booking.tsx` | Seat selection & booking | Seat grid, price calculation, payment |
| `Auth.tsx` | Login & Registration | Email/password login, Phone OTP, Sign up |
| `Profile.tsx` | User profile & history | Personal info, booking history, preferences |
| `Stream.tsx` | OTT streaming content | Movies & shows available for streaming |
| `Activities.tsx` | Events & activities | Concerts, sports, experiences |
| `Offers.tsx` | Deals & discounts | Current promotions and offers |
| `GiftCards.tsx` | Gift card purchase | Buy and manage gift cards |
| `AboutUs.tsx` | Company information | About the platform, team, values |
| `ContactUs.tsx` | Contact form | Get in touch, support |
| `TermsConditions.tsx` | Legal terms | Terms of service |
| `PrivacyPolicy.tsx` | Privacy information | Data handling policies |
| `RefundPolicy.tsx` | Refund rules | Cancellation and refund policies |
| `HelpSupport.tsx` | Help center | FAQs, support options |
| `NotFound.tsx` | 404 error page | Page not found handling |

### 2. **Components** (`src/components/`)

| Component | Purpose |
|-----------|---------|
| `Navbar.tsx` | Top navigation bar with logo, search, city selector, auth buttons |
| `Footer.tsx` | Bottom footer with links, social media, newsletter |
| `MovieCard.tsx` | Reusable movie display card with image, rating, title |
| `SearchDialog.tsx` | Global search popup for movies, events, shows |
| `Chatbot.tsx` | AI-powered chat assistant with voice input |
| `CitySelector.tsx` | Basic city selection dropdown |
| `EnhancedCitySelector.tsx` | Advanced city selector with location detection |
| `EmailSubscription.tsx` | Newsletter subscription form |
| `NotificationDropdown.tsx` | Bell icon with notification list |
| `NavLink.tsx` | Reusable navigation link component |

### 3. **UI Components** (`src/components/ui/`)

These are **Shadcn/UI** components - pre-built, accessible UI elements:

| Component | Purpose |
|-----------|---------|
| `button.tsx` | Styled buttons with variants |
| `card.tsx` | Container cards for content |
| `dialog.tsx` | Modal/popup dialogs |
| `input.tsx` | Text input fields |
| `tabs.tsx` | Tab navigation |
| `toast.tsx` | Notification toasts |
| `dropdown-menu.tsx` | Dropdown menus |
| `select.tsx` | Selection dropdowns |
| `badge.tsx` | Status badges |
| `avatar.tsx` | User avatars |
| `carousel.tsx` | Image/content carousels |
| `scroll-area.tsx` | Custom scrollable areas |
| `skeleton.tsx` | Loading placeholders |
| And 30+ more... | Various UI elements |

### 4. **Contexts** (`src/contexts/`)

| Context | Purpose |
|---------|---------|
| `CityContext.tsx` | Manages selected city across the app, persists to localStorage |

### 5. **Hooks** (`src/hooks/`)

| Hook | Purpose |
|------|---------|
| `use-mobile.tsx` | Detects if user is on mobile device |
| `use-toast.ts` | Manages toast notifications |

### 6. **Data** (`src/data/`)

| File | Purpose |
|------|---------|
| `mockData.ts` | Sample movie and event data |
| `theaterData.ts` | Theater information for 40+ Indian cities with coordinates |

---

## ⚙️ Backend Services

### Edge Functions (`supabase/functions/`)

| Function | Purpose | How It Works |
|----------|---------|--------------|
| `chat/index.ts` | AI Chatbot | Receives user messages, sends to AI gateway, returns streaming response |
| `transcribe/index.ts` | Voice to Text | Converts audio recordings to text using OpenAI Whisper |
| `text-to-speech/index.ts` | Text to Voice | Converts text responses to audio |
| `send-content-notification/index.ts` | Email Alerts | Sends emails to subscribers when new content is added |

### Authentication Flow

```
User Signs Up/Logs In
        │
        ▼
┌───────────────────┐
│   Supabase Auth   │
│  ┌─────────────┐  │
│  │Email/Pass   │  │
│  │Phone OTP    │  │
│  │Social Login │  │
│  └─────────────┘  │
└───────────────────┘
        │
        ▼
┌───────────────────┐
│  JWT Token Issued │
│  Stored in        │
│  localStorage     │
└───────────────────┘
        │
        ▼
┌───────────────────┐
│ Profile Created   │
│ in profiles table │
└───────────────────┘
```

---

## 🗄️ Database Schema

### Tables Overview

#### 1. **profiles** - User Information
```sql
- id (UUID) - Unique user ID (links to auth.users)
- email (TEXT) - User's email
- full_name (TEXT) - User's full name
- phone_number (TEXT) - Phone number
- avatar_url (TEXT) - Profile picture URL
- created_at (TIMESTAMP) - When account was created
- updated_at (TIMESTAMP) - Last profile update
```

#### 2. **bookings** - Ticket Reservations
```sql
- id (UUID) - Booking ID
- user_id (UUID) - Who made the booking
- movie_id (TEXT) - Which movie
- movie_title (TEXT) - Movie name
- theater_id (TEXT) - Theater identifier
- theater_name (TEXT) - Theater name
- theater_location (TEXT) - Theater address
- show_date (DATE) - Date of show
- show_time (TEXT) - Time of show
- seats (ARRAY) - Selected seats ['A1', 'A2']
- total_amount (INTEGER) - Total price in rupees
- booking_status (TEXT) - 'confirmed', 'cancelled'
- created_at (TIMESTAMP) - When booking was made
```

#### 3. **reviews** - Movie Reviews
```sql
- id (UUID) - Review ID
- user_id (UUID) - Who wrote the review
- movie_id (TEXT) - Which movie
- rating (INTEGER) - 1-5 stars
- review_text (TEXT) - Review content
- created_at (TIMESTAMP) - When written
- updated_at (TIMESTAMP) - Last edit
```

#### 4. **notifications** - User Alerts
```sql
- id (UUID) - Notification ID
- user_id (UUID) - Who receives it
- title (TEXT) - Notification title
- message (TEXT) - Notification content
- type (TEXT) - 'info', 'booking', 'offer'
- is_read (BOOLEAN) - Read status
- link (TEXT) - Action URL
- created_at (TIMESTAMP) - When created
```

#### 5. **email_subscriptions** - Newsletter Subscribers
```sql
- id (UUID) - Subscription ID
- user_id (UUID) - User ID (optional)
- email (TEXT) - Subscriber email
- subscribed_types (ARRAY) - ['movie', 'show', 'stream']
- is_active (BOOLEAN) - Subscription status
- created_at (TIMESTAMP) - When subscribed
```

#### 6. **content_items** - Movies/Shows Catalog
```sql
- id (UUID) - Content ID
- content_id (TEXT) - External ID
- title (TEXT) - Content title
- content_type (TEXT) - 'movie', 'show', 'stream'
- image_url (TEXT) - Poster image
- description (TEXT) - Synopsis
- genre (ARRAY) - ['Action', 'Drama']
- language (TEXT) - 'Hindi', 'English'
- release_date (DATE) - Release date
- notified_at (TIMESTAMP) - When subscribers were notified
```

### Row Level Security (RLS)

All tables have security policies:
- **Users can only see their own data** (bookings, profile, notifications)
- **Reviews are public** (anyone can read)
- **Content items are public** (catalog is visible to all)

---

## 📂 File Structure

```
cinebook/
├── public/                    # Static assets
│   ├── favicon.ico
│   ├── logo.png
│   └── robots.txt
│
├── src/                       # Source code
│   ├── assets/               # Images, fonts
│   │   ├── movie1.jpg
│   │   ├── movie2.jpg
│   │   └── ...
│   │
│   ├── components/           # Reusable components
│   │   ├── ui/              # Shadcn UI components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── MovieCard.tsx
│   │   ├── Chatbot.tsx
│   │   └── ...
│   │
│   ├── contexts/            # React contexts
│   │   └── CityContext.tsx
│   │
│   ├── data/                # Static data
│   │   ├── mockData.ts
│   │   └── theaterData.ts
│   │
│   ├── hooks/               # Custom hooks
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   │
│   ├── integrations/        # External integrations
│   │   └── supabase/
│   │       ├── client.ts    # Supabase client
│   │       └── types.ts     # Database types
│   │
│   ├── lib/                 # Utility functions
│   │   └── utils.ts
│   │
│   ├── pages/               # Page components
│   │   ├── Home.tsx
│   │   ├── Movies.tsx
│   │   ├── MovieDetail.tsx
│   │   ├── Booking.tsx
│   │   ├── Auth.tsx
│   │   ├── Profile.tsx
│   │   └── ...
│   │
│   ├── App.tsx              # Main app with routes
│   ├── App.css              # Global styles
│   ├── index.css            # Tailwind & CSS variables
│   └── main.tsx             # App entry point
│
├── supabase/                 # Backend
│   ├── functions/           # Edge functions
│   │   ├── chat/
│   │   ├── transcribe/
│   │   ├── text-to-speech/
│   │   └── send-content-notification/
│   ├── migrations/          # Database migrations
│   └── config.toml          # Supabase config
│
├── .env                      # Environment variables
├── index.html               # HTML template
├── package.json             # Dependencies
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript config
└── vite.config.ts           # Vite configuration
```

---

## ✨ Features Explanation

### 1. **Automatic Location Detection**
- Uses browser's Geolocation API
- Finds nearest city from 40+ supported cities
- Falls back to manual selection

### 2. **Movie Booking Flow**
```
Select City → Browse Movies → View Details → Select Theater & Time 
    → Choose Seats → Confirm Booking → Payment → Ticket Generated
```

### 3. **AI Chatbot**
- Voice input using microphone
- Text-to-speech for responses
- Powered by GPT models
- Helps with booking queries

### 4. **Real-time Notifications**
- New movie alerts
- Booking confirmations
- Offer notifications
- Uses Supabase Realtime

### 5. **User Authentication**
- Email/Password signup & login
- Phone number OTP verification
- Session persistence
- Profile management

### 6. **Search Functionality**
- Global search across movies, events, shows
- Recent searches saved
- Trending searches shown

### 7. **Responsive Design**
- Works on mobile, tablet, desktop
- Adaptive layouts
- Touch-friendly interactions

---

## 🔄 How It Works

### User Journey: Booking a Movie Ticket

```
1. USER OPENS APP
   └── React app loads in browser
   └── City context checks localStorage for saved city
   └── If no city, location detection triggered

2. USER BROWSES MOVIES
   └── Movies fetched from mockData.ts
   └── Filtered by selected city
   └── Displayed in responsive grid

3. USER SELECTS MOVIE
   └── Navigates to /movie/:id
   └── Movie details displayed
   └── Theaters fetched for selected city
   └── Showtimes shown

4. USER SELECTS SHOWTIME
   └── Navigates to /booking/:movieId/:theaterId
   └── Seat grid rendered
   └── User selects seats

5. USER CONFIRMS BOOKING
   └── Auth check - must be logged in
   └── Booking data sent to Supabase
   └── Inserted into 'bookings' table
   └── RLS ensures user owns the booking

6. CONFIRMATION
   └── Success toast shown
   └── Notification created
   └── User can view in Profile
```

### Data Flow

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Frontend   │────▶│   Supabase   │────▶│  PostgreSQL  │
│   (React)    │◀────│   Client     │◀────│   Database   │
└──────────────┘     └──────────────┘     └──────────────┘
       │                    │
       │                    ▼
       │            ┌──────────────┐
       │            │    Auth      │
       │            │   Service    │
       │            └──────────────┘
       │
       ▼
┌──────────────┐
│    Edge      │
│  Functions   │
│  (AI, Email) │
└──────────────┘
```

---

## 🔐 Security Features

1. **Row Level Security (RLS)** - Users can only access their own data
2. **JWT Authentication** - Secure token-based auth
3. **HTTPS** - All communications encrypted
4. **Input Validation** - Forms validated before submission
5. **CORS Headers** - Controlled cross-origin access

---

## 📊 Environment Variables

```bash
# Supabase Connection
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
VITE_SUPABASE_PROJECT_ID=your-project-id

# API Keys (stored in Supabase secrets)
OPENAI_API_KEY=sk-...
RESEND_API_KEY=re_...
LOVABLE_API_KEY=...
```

---

## 🚀 Getting Started (For Developers)

```bash
# Clone the repository
git clone <repository-url>

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 📱 Supported Features by Platform

| Feature | Web | Mobile Web |
|---------|-----|------------|
| Browse Movies | ✅ | ✅ |
| Book Tickets | ✅ | ✅ |
| Location Detection | ✅ | ✅ |
| Voice Search | ✅ | ✅ |
| Notifications | ✅ | ✅ |
| Profile Management | ✅ | ✅ |

---

## 📞 Support

For any queries or issues:
- Email: support@cinebook.com
- Help Center: /help
- AI Chatbot: Available on all pages

---

**Built with ❤️ using Lovable**
