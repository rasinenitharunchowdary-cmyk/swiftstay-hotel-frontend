export const roomTypes = ["Suite", "Deluxe", "Family", "Studio"];

export const rooms = [
  {
    id: "aurora-suite",
    name: "Aurora Signature Suite",
    type: "Suite",
    price: 420,
    guests: 4,
    size: "82 sqm",
    rating: 4.9,
    tag: "Panoramic skyline",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80",
    description:
      "A private residential-style suite with lounge seating, skyline views, marble bath, and premium evening turndown.",
    amenities: ["King bed", "Skyline view", "Lounge", "Smart climate", "Butler service"],
  },
  {
    id: "verdant-deluxe",
    name: "Verdant Deluxe Room",
    type: "Deluxe",
    price: 260,
    guests: 2,
    size: "48 sqm",
    rating: 4.8,
    tag: "Garden terrace",
    image:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1400&q=80",
    description:
      "A calm room with a private terrace, handwoven textures, rain shower, and easy access to the pool deck.",
    amenities: ["Queen bed", "Terrace", "Rain shower", "Work desk", "Pool access"],
  },
  {
    id: "harbor-family",
    name: "Harbor Family Residence",
    type: "Family",
    price: 340,
    guests: 5,
    size: "68 sqm",
    rating: 4.7,
    tag: "Connected rooms",
    image:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80",
    description:
      "Designed for longer stays with connected sleeping areas, a dining corner, quiet storage, and kid-friendly amenities.",
    amenities: ["Two beds", "Dining corner", "Kids kit", "Laundry", "Connected layout"],
  },
  {
    id: "atelier-studio",
    name: "Atelier Studio",
    type: "Studio",
    price: 210,
    guests: 2,
    size: "42 sqm",
    rating: 4.6,
    tag: "Business ready",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80",
    description:
      "A focused studio for business travel with fast Wi-Fi, generous desk space, espresso service, and flexible lighting.",
    amenities: ["King bed", "Work zone", "Espresso bar", "Fast Wi-Fi", "City view"],
  },
  {
    id: "celeste-penthouse",
    name: "Celeste Penthouse",
    type: "Suite",
    price: 680,
    guests: 6,
    size: "126 sqm",
    rating: 5,
    tag: "Private dining",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    description:
      "An elevated penthouse with private dining, a broad terrace, soaking tub, and dedicated concierge planning.",
    amenities: ["Terrace", "Dining room", "Concierge", "Soaking tub", "Sound system"],
  },
  {
    id: "courtyard-deluxe",
    name: "Courtyard Deluxe Room",
    type: "Deluxe",
    price: 240,
    guests: 3,
    size: "46 sqm",
    rating: 4.7,
    tag: "Quiet courtyard",
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1400&q=80",
    description:
      "A refined room facing the internal courtyard with layered lighting, plush linens, and a compact reading nook.",
    amenities: ["King bed", "Courtyard view", "Reading nook", "Mini bar", "Rain shower"],
  },
];

export const featuredRooms = rooms.slice(0, 3);
