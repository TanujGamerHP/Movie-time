import { generateAllCityShowtimes } from "./theaterData";
import pushpa2 from "@/assets/pushpa-2.jpg";
import kalki from "@/assets/kalki.jpg";
import shaitaan from "@/assets/shaitaan.jpg";
import stree2 from "@/assets/stree-2.jpg";
import fighter from "@/assets/fighter.jpg";
import animal from "@/assets/animal.jpg";
import bb3 from "@/assets/bb3.jpg";
import dunki from "@/assets/dunki.jpg";
import jawan from "@/assets/jawan.jpg";

const allCityShowtimes = generateAllCityShowtimes();

export const movies = [
  {
    id: "pushpa-2",
    title: "Pushpa 2: The Rule",
    image: pushpa2,
    rating: 8.8,
    votes: "250.3K",
    genre: ["Action", "Drama", "Thriller"],
    language: "Telugu, Hindi, Tamil",
    description: "The clash is on as Pushpa and Bhanwar Singh continue their rivalry in this epic conclusion.",
    duration: "2h 45m",
    releaseDate: "2024-12-05",
    cast: ["Allu Arjun", "Fahadh Faasil", "Rashmika Mandanna"],
    director: "Sukumar",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    showtimes: allCityShowtimes
  },
  {
    id: "kalki-2898-ad",
    title: "Kalki 2898 AD",
    image: kalki,
    rating: 8.5,
    votes: "400.1K",
    genre: ["Sci-Fi", "Action", "Mythology"],
    language: "Telugu, Hindi, Tamil",
    description: "A modern-day avatar of Vishnu descends to Earth to protect the world from evil forces in a dystopian future.",
    duration: "3h 1m",
    releaseDate: "2024-06-27",
    cast: ["Prabhas", "Amitabh Bachchan", "Kamal Haasan", "Deepika Padukone"],
    director: "Nag Ashwin",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    showtimes: allCityShowtimes
  },
  {
    id: "shaitaan",
    title: "Shaitaan",
    image: shaitaan,
    rating: 7.9,
    votes: "110.2K",
    genre: ["Horror", "Thriller"],
    language: "Hindi",
    description: "A family's peaceful weekend getaway turns into a nightmare when an uninvited guest with dark powers infiltrates their home.",
    duration: "2h 12m",
    releaseDate: "2024-03-08",
    cast: ["Ajay Devgn", "R. Madhavan", "Jyothika"],
    director: "Vikas Bahl",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    showtimes: allCityShowtimes
  },
  {
    id: "stree-2",
    title: "Stree 2",
    image: stree2,
    rating: 8.7,
    votes: "320.5K",
    genre: ["Comedy", "Horror"],
    language: "Hindi",
    description: "The town of Chanderi is haunted again. This time, women are abducted by a headless ghost, leading Vicky and his friends on a new hilarious and spooky adventure.",
    duration: "2h 29m",
    releaseDate: "2024-08-15",
    cast: ["Shraddha Kapoor", "Rajkummar Rao", "Pankaj Tripathi"],
    director: "Amar Kaushik",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    showtimes: allCityShowtimes
  },
  {
    id: "fighter",
    title: "Fighter",
    image: fighter,
    rating: 7.5,
    votes: "180.4K",
    genre: ["Action", "Thriller"],
    language: "Hindi",
    description: "Top IAF aviators come together to form Air Dragons in the face of imminent danger. Fighter is the story of camaraderie, brotherhood, and battles for the nation.",
    duration: "2h 46m",
    releaseDate: "2024-01-25",
    cast: ["Hrithik Roshan", "Deepika Padukone", "Anil Kapoor"],
    director: "Siddharth Anand",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    showtimes: allCityShowtimes
  },
  {
    id: "animal",
    title: "Animal",
    image: animal,
    rating: 8.2,
    votes: "500.6K",
    genre: ["Action", "Crime", "Drama"],
    language: "Hindi",
    description: "The hardened son of a powerful industrialist returns home after years abroad and vows to take bloody revenge on those threatening his father's life.",
    duration: "3h 21m",
    releaseDate: "2023-12-01",
    cast: ["Ranbir Kapoor", "Anil Kapoor", "Bobby Deol", "Rashmika Mandanna"],
    director: "Sandeep Reddy Vanga",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    showtimes: allCityShowtimes
  },
  {
    id: "bhool-bhulaiyaa-3",
    title: "Bhool Bhulaiyaa 3",
    image: bb3,
    rating: 7.2,
    votes: "95.5K",
    genre: ["Comedy", "Horror"],
    language: "Hindi",
    description: "Ruhaan, a ghost hunter, takes up a lucrative job to exorcise a haunted haveli where the terrifying spirit of Manjulika resides.",
    duration: "2h 38m",
    releaseDate: "2024-11-01",
    cast: ["Kartik Aaryan", "Vidya Balan", "Madhuri Dixit", "Triptii Dimri"],
    director: "Anees Bazmee",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    showtimes: allCityShowtimes
  },
  {
    id: "dunki",
    title: "Dunki",
    image: dunki,
    rating: 8.0,
    votes: "210.4K",
    genre: ["Comedy", "Drama"],
    language: "Hindi",
    description: "Four friends from a village in Punjab share a common dream: to go to England. Their problem is that they have neither the visa nor the ticket.",
    duration: "2h 41m",
    releaseDate: "2023-12-21",
    cast: ["Shah Rukh Khan", "Taapsee Pannu", "Vicky Kaushal"],
    director: "Rajkumar Hirani",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    showtimes: allCityShowtimes
  },
  {
    id: "jawan",
    title: "Jawan",
    image: jawan,
    rating: 8.4,
    votes: "450.2K",
    genre: ["Action", "Thriller"],
    language: "Hindi",
    description: "A high-octane action thriller which outlines the emotional journey of a man who is set to rectify the wrongs in society.",
    duration: "2h 49m",
    releaseDate: "2023-09-07",
    cast: ["Shah Rukh Khan", "Nayanthara", "Vijay Sethupathi"],
    director: "Atlee",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    showtimes: allCityShowtimes
  }
];

export const events = [
  {
    id: "1",
    title: "Coldplay: Music Of The Spheres Tour",
    image: "https://upload.wikimedia.org/wikipedia/en/thumb/8/87/Coldplay_-_Music_of_the_Spheres.png/220px-Coldplay_-_Music_of_the_Spheres.png",
    date: "Jan 18, 2025",
    venue: "DY Patil Stadium, Mumbai",
    category: "Music",
  },
  {
    id: "2",
    title: "Zakir Khan Live",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Zakir_Khan.jpg/220px-Zakir_Khan.jpg",
    date: "Feb 10, 2025",
    venue: "Siri Fort Auditorium, Delhi",
    category: "Comedy",
  },
  {
    id: "3",
    title: "IPL 2025 Final",
    image: "https://upload.wikimedia.org/wikipedia/en/thumb/2/2b/Indian_Premier_League_Official_Logo.svg/1200px-Indian_Premier_League_Official_Logo.svg.png",
    date: "May 25, 2025",
    venue: "Narendra Modi Stadium, Ahmedabad",
    category: "Sports",
  },
  {
    id: "4",
    title: "Arijit Singh Tour 2025",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Arijit_Singh_performing_at_a_concert_%28cropped%29.jpg/220px-Arijit_Singh_performing_at_a_concert_%28cropped%29.jpg",
    date: "Mar 05, 2025",
    venue: "NSCI Dome, Mumbai",
    category: "Music",
  }
];
