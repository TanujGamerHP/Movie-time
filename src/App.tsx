import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Chatbot } from "@/components/Chatbot";
import { CityProvider } from "@/contexts/CityContext";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetail from "./pages/MovieDetail";
import Booking from "./pages/Booking";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import Stream from "./pages/Stream";
import Activities from "./pages/Activities";
import Offers from "./pages/Offers";
import GiftCards from "./pages/GiftCards";
import ListYourShow from "./pages/ListYourShow";
import Corporates from "./pages/Corporates";
import HelpSupport from "./pages/HelpSupport";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import TermsConditions from "./pages/TermsConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import RefundPolicy from "./pages/RefundPolicy";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CityProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/movie/:id" element={<MovieDetail />} />
            <Route path="/booking/:movieId/:theaterId" element={<Booking />} />
            <Route path="/stream" element={<Stream />} />
            <Route path="/events" element={<Home />} />
            <Route path="/plays" element={<Home />} />
            <Route path="/sports" element={<Home />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/gift-cards" element={<GiftCards />} />
            <Route path="/list-your-show" element={<ListYourShow />} />
            <Route path="/corporates" element={<Corporates />} />
            <Route path="/help" element={<HelpSupport />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/terms" element={<TermsConditions />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/refund" element={<RefundPolicy />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <Chatbot />
      </TooltipProvider>
    </CityProvider>
  </QueryClientProvider>
);

export default App;
