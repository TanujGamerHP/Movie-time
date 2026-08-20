// Theater data for all major Indian cities
export const theatersByCity: Record<string, { id: string; name: string; location: string; times: string[] }[]> = {
  Mumbai: [
    { id: "pvr-phoenix-mumbai", name: "PVR Phoenix Palladium", location: "Lower Parel, Mumbai", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-rcity-mumbai", name: "INOX R-City Mall", location: "Ghatkopar, Mumbai", times: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"] },
    { id: "cinepolis-andheri", name: "Cinepolis Andheri West", location: "Andheri West, Mumbai", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "moviemax-infiniti-mumbai", name: "Moviemax Infiniti Mall", location: "Malad, Mumbai", times: ["10:15 AM", "1:45 PM", "5:15 PM", "8:45 PM"] },
    { id: "metro-inox-mumbai", name: "Metro INOX", location: "Marine Lines, Mumbai", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
    { id: "carnival-imax-wadala", name: "Carnival IMAX", location: "Wadala, Mumbai", times: ["11:15 AM", "2:45 PM", "6:15 PM", "9:45 PM"] },
  ],
  "Delhi-NCR": [
    { id: "pvr-select-citywalk", name: "PVR Select City Walk", location: "Saket, Delhi", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "pvr-plaza-cp", name: "PVR Plaza", location: "Connaught Place, Delhi", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
    { id: "inox-nehru-place", name: "INOX Nehru Place", location: "Nehru Place, Delhi", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "cinepolis-dlf-avenue", name: "Cinepolis DLF Avenue", location: "Saket, Delhi", times: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"] },
    { id: "carnival-janakpuri", name: "Carnival Cinemas", location: "Janakpuri, Delhi", times: ["10:45 AM", "2:15 PM", "5:45 PM", "9:15 PM"] },
    { id: "wave-raja-garden", name: "Wave Cinemas", location: "Raja Garden, Delhi", times: ["11:15 AM", "2:45 PM", "6:15 PM", "9:45 PM"] },
  ],
  Bangalore: [
    { id: "pvr-orion-bangalore", name: "PVR Orion Mall", location: "Rajajinagar, Bangalore", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-garuda-bangalore", name: "INOX Garuda Mall", location: "Magrath Road, Bangalore", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "cinepolis-forum-bangalore", name: "Cinepolis Forum Mall", location: "Koramangala, Bangalore", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
    { id: "pvr-vega-bangalore", name: "PVR Vega City", location: "Bannerghatta Road, Bangalore", times: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"] },
    { id: "gopalan-bannerghatta", name: "Gopalan Cinemas", location: "Bannerghatta, Bangalore", times: ["10:15 AM", "1:45 PM", "5:15 PM", "8:45 PM"] },
    { id: "mukunda-theatre", name: "Mukunda Theatre", location: "Bangalore", times: ["11:15 AM", "2:45 PM", "6:15 PM", "9:45 PM"] },
  ],
  Chennai: [
    { id: "pvr-vr-chennai", name: "PVR VR Mall", location: "Anna Nagar, Chennai", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-express-chennai", name: "INOX Express Avenue", location: "Thousand Lights, Chennai", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "spi-palazzo-chennai", name: "SPI Palazzo", location: "Chennai", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
    { id: "ags-tnagar-chennai", name: "AGS Cinemas", location: "T. Nagar, Chennai", times: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"] },
    { id: "sathyam-chennai", name: "Sathyam Cinemas", location: "Royapettah, Chennai", times: ["10:45 AM", "2:15 PM", "5:45 PM", "9:15 PM"] },
    { id: "rohini-silver-chennai", name: "Rohini Silver Screens", location: "Chennai", times: ["11:15 AM", "2:45 PM", "6:15 PM", "9:45 PM"] },
  ],
  Hyderabad: [
    { id: "pvr-inorbit-hyderabad", name: "PVR Inorbit Mall", location: "Madhapur, Hyderabad", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-gvk-hyderabad", name: "INOX GVK One", location: "Banjara Hills, Hyderabad", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "amb-gachibowli", name: "AMB Cinemas", location: "Gachibowli, Hyderabad", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
    { id: "prasads-hyderabad", name: "Prasads Multiplex", location: "Hyderabad", times: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"] },
    { id: "asian-cinesquare", name: "Asian CineSquare", location: "Hyderabad", times: ["10:45 AM", "2:15 PM", "5:45 PM", "9:15 PM"] },
    { id: "cinepolis-manjeera", name: "Cinepolis Manjeera", location: "Kukatpally, Hyderabad", times: ["11:15 AM", "2:45 PM", "6:15 PM", "9:45 PM"] },
  ],
  Kolkata: [
    { id: "inox-south-kolkata", name: "INOX South City", location: "Prince Anwar Shah Road, Kolkata", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "pvr-mani-kolkata", name: "PVR Mani Square", location: "EM Bypass, Kolkata", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "cinepolis-acropolis-kolkata", name: "Cinepolis Acropolis", location: "Kolkata", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
    { id: "carnival-saltlake", name: "Carnival Salt Lake", location: "Salt Lake, Kolkata", times: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"] },
    { id: "navina-kolkata", name: "Navina Cinemas", location: "Kolkata", times: ["10:45 AM", "2:15 PM", "5:45 PM", "9:15 PM"] },
    { id: "priya-kolkata", name: "Priya Cinema", location: "Kolkata", times: ["11:15 AM", "2:45 PM", "6:15 PM", "9:45 PM"] },
  ],
  Pune: [
    { id: "pvr-pavilion-pune", name: "PVR Pavilion Mall", location: "Shivaji Nagar, Pune", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-amanora-pune", name: "INOX Amanora", location: "Hadapsar, Pune", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "cinepolis-seasons-pune", name: "Cinepolis Seasons Mall", location: "Magarpatta, Pune", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
    { id: "city-pride-kothrud", name: "City Pride Kothrud", location: "Kothrud, Pune", times: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"] },
    { id: "carnival-hinjewadi", name: "Carnival Hinjewadi", location: "Hinjewadi, Pune", times: ["10:45 AM", "2:15 PM", "5:45 PM", "9:15 PM"] },
  ],
  Ahmedabad: [
    { id: "pvr-acropolis-ahmedabad", name: "PVR Acropolis", location: "Thaltej, Ahmedabad", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-himalaya-ahmedabad", name: "INOX Himalaya Mall", location: "Drive-In Road, Ahmedabad", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "cinepolis-ahmedabad-one", name: "Cinepolis Ahmedabad One", location: "Vastrapur, Ahmedabad", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
    { id: "city-gold-ashram", name: "City Gold Ashram Road", location: "Ashram Road, Ahmedabad", times: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"] },
    { id: "wide-angle-ahmedabad", name: "Wide Angle Multiplex", location: "Ahmedabad", times: ["10:45 AM", "2:15 PM", "5:45 PM", "9:15 PM"] },
  ],
  Jaipur: [
    { id: "inox-gt-central", name: "INOX GT Central", location: "Jaipur", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "pvr-triton-jaipur", name: "PVR Triton Mall", location: "Jaipur", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "cinepolis-wtp-jaipur", name: "Cinepolis World Trade Park", location: "Malviya Nagar, Jaipur", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
    { id: "raj-mandir-jaipur", name: "Raj Mandir Cinema", location: "MI Road, Jaipur", times: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"] },
    { id: "carnival-vaishali-jaipur", name: "Carnival Vaishali", location: "Vaishali Nagar, Jaipur", times: ["10:45 AM", "2:15 PM", "5:45 PM", "9:15 PM"] },
  ],
  Chandigarh: [
    { id: "pvr-elante-chandigarh", name: "PVR Elante Mall", location: "Industrial Area, Chandigarh", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "inox-sector17-chandigarh", name: "INOX Sector 17", location: "Sector 17, Chandigarh", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
    { id: "cinepolis-bestech-chandigarh", name: "Cinepolis Bestech", location: "Mohali, Chandigarh", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "fun-cinemas-mani-majra", name: "Fun Cinemas", location: "Mani Majra, Chandigarh", times: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"] },
  ],
  Lucknow: [
    { id: "pvr-phoenix-lucknow", name: "PVR Phoenix Palassio", location: "Shaheed Path, Lucknow", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-riverside-lucknow", name: "INOX Riverside Mall", location: "Gomti Nagar, Lucknow", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "cinepolis-one-awadh", name: "Cinepolis One Awadh", location: "Gomti Nagar, Lucknow", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
    { id: "carnival-alambagh", name: "Carnival Alambagh", location: "Alambagh, Lucknow", times: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"] },
  ],
  Kanpur: [
    { id: "pvr-zsquare-kanpur", name: "PVR Z Square Mall", location: "Kanpur", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "carnival-southx-kanpur", name: "Carnival South X Mall", location: "Kanpur", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
  ],
  Indore: [
    { id: "pvr-treasure-indore", name: "PVR Treasure Island", location: "MG Road, Indore", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-c21-indore", name: "INOX C21 Mall", location: "Vijay Nagar, Indore", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "carnival-malhar-indore", name: "Carnival Malhar Mall", location: "Indore", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
  ],
  Bhopal: [
    { id: "pvr-db-bhopal", name: "PVR DB Mall", location: "MP Nagar, Bhopal", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-capital-bhopal", name: "INOX Capital Mall", location: "Bhopal", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "carnival-bhopal", name: "Carnival Bhopal", location: "Bhopal", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
  ],
  Patna: [
    { id: "pvr-city-patna", name: "PVR City Centre", location: "Patna", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "cinepolis-pm-patna", name: "Cinepolis P&M Mall", location: "Pataliputra, Patna", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "carnival-patna", name: "Carnival Patna", location: "Patna", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
  ],
  Ranchi: [
    { id: "pvr-mall-ranchi", name: "PVR Mall of Ranchi", location: "Ranchi", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "carnival-ranchi", name: "Carnival Ranchi", location: "Ranchi", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
  ],
  Guwahati: [
    { id: "pvr-city-guwahati", name: "PVR City Centre", location: "Guwahati", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-central-guwahati", name: "INOX Central Mall", location: "Guwahati", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
  ],
  Bhubaneswar: [
    { id: "pvr-dn-bhubaneswar", name: "PVR DN Regalia", location: "Bhubaneswar", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "cinepolis-esplanade-bhubaneswar", name: "Cinepolis Esplanade", location: "Bhubaneswar", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
  ],
  Cuttack: [
    { id: "cinepolis-cuttack", name: "Cinepolis Cuttack", location: "Cuttack", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
  ],
  Kochi: [
    { id: "pvr-lulu-kochi", name: "PVR Lulu Mall", location: "Edappally, Kochi", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "cinepolis-center-kochi", name: "Cinepolis Centre Square", location: "MG Road, Kochi", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "carnival-oberon-kochi", name: "Carnival Oberon Mall", location: "Edappally, Kochi", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
  ],
  Trivandrum: [
    { id: "pvr-lulu-trivandrum", name: "PVR Lulu Mall", location: "Trivandrum", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "aries-plex-trivandrum", name: "Aries Plex SL", location: "Trivandrum", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
  ],
  Coimbatore: [
    { id: "pvr-brookefields-coimbatore", name: "PVR Brookefields", location: "Coimbatore", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-prozone-coimbatore", name: "INOX Prozone", location: "Coimbatore", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "kg-cinemas-coimbatore", name: "KG Cinemas", location: "Coimbatore", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
  ],
  Madurai: [
    { id: "inox-vishaal-madurai", name: "INOX Vishaal Mall", location: "Madurai", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "vetri-cinemas-madurai", name: "Vetri Cinemas", location: "Madurai", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
  ],
  Tirunelveli: [
    { id: "ram-cinemas-tirunelveli", name: "Ram Cinemas", location: "Tirunelveli", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
  ],
  Vijayawada: [
    { id: "pvr-ripples-vijayawada", name: "PVR Ripples Mall", location: "Vijayawada", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-lepl-vijayawada", name: "INOX LEPL Icon", location: "Vijayawada", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
  ],
  Visakhapatnam: [
    { id: "inox-cmr-vizag", name: "INOX CMR Central", location: "MVP Colony, Visakhapatnam", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "jagadamba-vizag", name: "Jagadamba Cinemas", location: "Visakhapatnam", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
  ],
  Solan: [
    { id: "gsquare-solan", name: "G Square Mall Cinema", location: "Solan", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "ayaan-solan", name: "Ayaan Cinema", location: "Solan", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "cp-mall-solan", name: "CP Mall Theatre", location: "Solan", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
  ],
  Shimla: [
    { id: "gaiety-shimla", name: "Gaiety Theatre", location: "Shimla", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "ritz-shimla", name: "Ritz Cinema", location: "Shimla", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
  ],
  Ludhiana: [
    { id: "pvr-silver-ludhiana", name: "PVR Silver Arc", location: "Ferozepur Road, Ludhiana", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "cinepolis-mbd-ludhiana", name: "Cinepolis MBD Neopolis", location: "Ludhiana", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "wave-ludhiana", name: "Wave Cinemas", location: "Ludhiana", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
  ],
  Amritsar: [
    { id: "pvr-mall-amritsar", name: "PVR Mall of Amritsar", location: "Amritsar", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-trillium-amritsar", name: "INOX Trillium Mall", location: "Amritsar", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "carnival-amritsar", name: "Carnival Cinemas", location: "Amritsar", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
  ],
  Dehradun: [
    { id: "pvr-centrio-dehradun", name: "PVR Centrio Mall", location: "Dehradun", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "carnival-dehradun", name: "Carnival Dehradun", location: "Dehradun", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
  ],
  Noida: [
    { id: "pvr-logix-noida", name: "PVR Logix Mall", location: "Sector 32, Noida", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "cinepolis-dlf-noida", name: "Cinepolis DLF Mall", location: "Noida", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "inox-shipra-noida", name: "INOX Shipra", location: "Indirapuram, Noida", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
  ],
  Ghaziabad: [
    { id: "pvr-mahagun-ghaziabad", name: "PVR Mahagun Mall", location: "Vaishali, Ghaziabad", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-gaur-ghaziabad", name: "INOX Gaur Mall", location: "Ghaziabad", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
  ],
  Faridabad: [
    { id: "pvr-crown-faridabad", name: "PVR Crown Plaza", location: "Faridabad", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-srs-faridabad", name: "INOX SRS Mall", location: "Faridabad", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
  ],
  Gurugram: [
    { id: "pvr-ambience-gurugram", name: "PVR Ambience Mall", location: "Gurugram", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "inox-cyberhub-gurugram", name: "INOX Cyber Hub", location: "Gurugram", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "cinepolis-ardee-gurugram", name: "Cinepolis Ardee", location: "Gurugram", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
  ],
  Surat: [
    { id: "inox-rahulraj-surat", name: "INOX Rahulraj Mall", location: "Piplod, Surat", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "pvr-vr-surat", name: "PVR VR Mall", location: "Dumas Road, Surat", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
    { id: "cinepolis-surat", name: "Cinepolis Imperial Square", location: "Vesu, Surat", times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"] },
  ],
  Nagpur: [
    { id: "inox-empress-nagpur", name: "INOX Empress Mall", location: "Wardha Road, Nagpur", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "pvr-trilium-nagpur", name: "PVR Trilium Mall", location: "Koradi Road, Nagpur", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
  ],
  Vadodara: [
    { id: "inox-inorbit-vadodara", name: "INOX Inorbit Mall", location: "Gorwa, Vadodara", times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"] },
    { id: "pvr-centre-vadodara", name: "PVR Centre Square", location: "Race Course, Vadodara", times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"] },
  ],
};

// City coordinates for reverse geocoding
export const cityCoordinates: Record<string, { lat: number; lng: number; radius: number }> = {
  Mumbai: { lat: 19.076, lng: 72.8777, radius: 50 },
  "Delhi-NCR": { lat: 28.6139, lng: 77.209, radius: 80 },
  Bangalore: { lat: 12.9716, lng: 77.5946, radius: 40 },
  Chennai: { lat: 13.0827, lng: 80.2707, radius: 40 },
  Hyderabad: { lat: 17.385, lng: 78.4867, radius: 40 },
  Kolkata: { lat: 22.5726, lng: 88.3639, radius: 40 },
  Pune: { lat: 18.5204, lng: 73.8567, radius: 30 },
  Ahmedabad: { lat: 23.0225, lng: 72.5714, radius: 30 },
  Jaipur: { lat: 26.9124, lng: 75.7873, radius: 30 },
  Chandigarh: { lat: 30.7333, lng: 76.7794, radius: 25 },
  Lucknow: { lat: 26.8467, lng: 80.9462, radius: 25 },
  Kanpur: { lat: 26.4499, lng: 80.3319, radius: 25 },
  Indore: { lat: 22.7196, lng: 75.8577, radius: 25 },
  Bhopal: { lat: 23.2599, lng: 77.4126, radius: 25 },
  Patna: { lat: 25.5941, lng: 85.1376, radius: 25 },
  Ranchi: { lat: 23.3441, lng: 85.3096, radius: 25 },
  Guwahati: { lat: 26.1445, lng: 91.7362, radius: 25 },
  Bhubaneswar: { lat: 20.2961, lng: 85.8245, radius: 25 },
  Cuttack: { lat: 20.4625, lng: 85.8828, radius: 20 },
  Kochi: { lat: 9.9312, lng: 76.2673, radius: 25 },
  Trivandrum: { lat: 8.5241, lng: 76.9366, radius: 25 },
  Coimbatore: { lat: 11.0168, lng: 76.9558, radius: 25 },
  Madurai: { lat: 9.9252, lng: 78.1198, radius: 25 },
  Tirunelveli: { lat: 8.7139, lng: 77.7567, radius: 20 },
  Vijayawada: { lat: 16.5062, lng: 80.648, radius: 25 },
  Visakhapatnam: { lat: 17.6868, lng: 83.2185, radius: 25 },
  Solan: { lat: 30.9045, lng: 77.0967, radius: 15 },
  Shimla: { lat: 31.1048, lng: 77.1734, radius: 15 },
  Ludhiana: { lat: 30.901, lng: 75.8573, radius: 25 },
  Amritsar: { lat: 31.634, lng: 74.8723, radius: 25 },
  Dehradun: { lat: 30.3165, lng: 78.0322, radius: 20 },
  Noida: { lat: 28.5355, lng: 77.391, radius: 20 },
  Ghaziabad: { lat: 28.6692, lng: 77.4538, radius: 20 },
  Faridabad: { lat: 28.4089, lng: 77.3178, radius: 20 },
  Gurugram: { lat: 28.4595, lng: 77.0266, radius: 25 },
  Surat: { lat: 21.1702, lng: 72.8311, radius: 30 },
  Nagpur: { lat: 21.1458, lng: 79.0882, radius: 25 },
  Vadodara: { lat: 22.3072, lng: 73.1812, radius: 25 },
};

// Find nearest city based on coordinates
export const findNearestCity = (lat: number, lng: number): string => {
  let nearestCity = "Mumbai";
  let minDistance = Infinity;

  Object.entries(cityCoordinates).forEach(([city, coords]) => {
    const distance = Math.sqrt(
      Math.pow(lat - coords.lat, 2) + Math.pow(lng - coords.lng, 2)
    );
    if (distance < minDistance) {
      minDistance = distance;
      nearestCity = city;
    }
  });

  return nearestCity;
};

// Helper function to generate showtimes for all cities for a movie
export const generateAllCityShowtimes = () => {
  return Object.entries(theatersByCity).map(([city, theaters]) => ({
    city,
    theaters: theaters.map(theater => ({
      id: theater.id,
      name: theater.name,
      location: theater.location,
      times: theater.times,
    })),
  }));
};
