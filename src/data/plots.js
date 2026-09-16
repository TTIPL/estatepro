export const projects = [
  {
    id: 1,
    name: "Green Valley Phase 1",
    location: "Avadi, Chennai",
    description:
      "DTCP-approved residential plots with good road connectivity and essential amenities.",
    totalPlots: 48,
    availablePlots: 18,
    status: "Active",
  },
  {
    id: 2,
    name: "Sri Lakshmi Nagar",
    location: "Poonamallee, Chennai",
    description:
      "Residential plots located in a developing neighborhood with convenient access to schools and transport.",
    totalPlots: 36,
    availablePlots: 11,
    status: "Active",
  },
  {
    id: 3,
    name: "Royal Garden Extension",
    location: "Thirumullaivoyal, Chennai",
    description:
      "Well-planned residential plots suitable for building individual houses.",
    totalPlots: 30,
    availablePlots: 7,
    status: "Limited Availability",
  },
];

export const plots = [
  {
    id: 1,
    projectId: 1,
    plotNumber: "A-01",
    projectName: "Green Valley Phase 1",
    location: "Avadi, Chennai",
    area: 1200,
    length: 40,
    width: 30,
    facing: "East",
    roadWidth: 30,
    price: 3600000,
    pricePerSqft: 3000,
    status: "Available",
    type: "Residential",
    featured: true,
    image: "/images/plots/plot-1.jpg",
    images: [
      "/images/plots/plot-1.jpg",
      "/images/plots/plot-1-2.jpg",
    ],
    description:
      "East-facing residential plot with a 30 ft road. Suitable for individual residential construction.",
    amenities: [
      "30 ft Road",
      "Street Lights",
      "Water Connection",
      "Electricity",
      "Gated Entrance",
    ],
    nearbyPlaces: [
      {
        name: "Avadi Railway Station",
        distance: "4.2 km",
      },
      {
        name: "Bus Stand",
        distance: "3.5 km",
      },
      {
        name: "Government Hospital",
        distance: "4.8 km",
      },
      {
        name: "School",
        distance: "2.1 km",
      },
    ],
    latitude: 13.1143,
    longitude: 80.1098,
  },

  {
    id: 2,
    projectId: 1,
    plotNumber: "A-02",
    projectName: "Green Valley Phase 1",
    location: "Avadi, Chennai",
    area: 1500,
    length: 50,
    width: 30,
    facing: "North",
    roadWidth: 30,
    price: 4500000,
    pricePerSqft: 3000,
    status: "Available",
    type: "Residential",
    featured: true,
    image: "/images/plots/plot-2.jpg",
    images: [
      "/images/plots/plot-2.jpg",
      "/images/plots/plot-2-2.jpg",
    ],
    description:
      "North-facing residential plot in a developing residential layout.",
    amenities: [
      "30 ft Road",
      "Street Lights",
      "Water Connection",
      "Electricity",
    ],
    nearbyPlaces: [
      {
        name: "Avadi Railway Station",
        distance: "4.5 km",
      },
      {
        name: "School",
        distance: "2.4 km",
      },
    ],
    latitude: 13.1151,
    longitude: 80.1112,
  },

  {
    id: 3,
    projectId: 1,
    plotNumber: "A-03",
    projectName: "Green Valley Phase 1",
    location: "Avadi, Chennai",
    area: 1000,
    length: 40,
    width: 25,
    facing: "West",
    roadWidth: 24,
    price: 2800000,
    pricePerSqft: 2800,
    status: "Reserved",
    type: "Residential",
    featured: false,
    image: "/images/plots/plot-3.jpg",
    images: ["/images/plots/plot-3.jpg"],
    description:
      "Compact residential plot suitable for a comfortable individual home.",
    amenities: [
      "24 ft Road",
      "Electricity",
      "Street Lights",
    ],
    nearbyPlaces: [
      {
        name: "Bus Stop",
        distance: "1.2 km",
      },
    ],
    latitude: 13.1162,
    longitude: 80.1125,
  },

  {
    id: 4,
    projectId: 2,
    plotNumber: "B-11",
    projectName: "Sri Lakshmi Nagar",
    location: "Poonamallee, Chennai",
    area: 1200,
    length: 40,
    width: 30,
    facing: "South",
    roadWidth: 30,
    price: 4200000,
    pricePerSqft: 3500,
    status: "Available",
    type: "Residential",
    featured: true,
    image: "/images/plots/plot-4.jpg",
    images: ["/images/plots/plot-4.jpg"],
    description:
      "Residential plot with a wide road and convenient access to major roads.",
    amenities: [
      "30 ft Road",
      "Electricity",
      "Water Connection",
      "Street Lights",
    ],
    nearbyPlaces: [
      {
        name: "Poonamallee Bus Stand",
        distance: "3.1 km",
      },
      {
        name: "School",
        distance: "1.8 km",
      },
    ],
    latitude: 13.0475,
    longitude: 80.0945,
  },

  {
    id: 5,
    projectId: 2,
    plotNumber: "B-12",
    projectName: "Sri Lakshmi Nagar",
    location: "Poonamallee, Chennai",
    area: 1800,
    length: 60,
    width: 30,
    facing: "East",
    roadWidth: 40,
    price: 6300000,
    pricePerSqft: 3500,
    status: "Available",
    type: "Residential",
    featured: true,
    image: "/images/plots/plot-5.jpg",
    images: ["/images/plots/plot-5.jpg"],
    description:
      "Large east-facing residential plot with a 40 ft road.",
    amenities: [
      "40 ft Road",
      "Electricity",
      "Water Connection",
      "Gated Entrance",
      "Street Lights",
    ],
    nearbyPlaces: [
      {
        name: "Main Road",
        distance: "500 m",
      },
      {
        name: "School",
        distance: "2 km",
      },
    ],
    latitude: 13.0491,
    longitude: 80.0962,
  },

  {
    id: 6,
    projectId: 3,
    plotNumber: "C-07",
    projectName: "Royal Garden Extension",
    location: "Thirumullaivoyal, Chennai",
    area: 900,
    length: 36,
    width: 25,
    facing: "North-East",
    roadWidth: 24,
    price: 2430000,
    pricePerSqft: 2700,
    status: "Available",
    type: "Residential",
    featured: false,
    image: "/images/plots/plot-6.jpg",
    images: ["/images/plots/plot-6.jpg"],
    description:
      "North-east facing residential plot in a developing neighborhood.",
    amenities: [
      "24 ft Road",
      "Electricity",
      "Street Lights",
    ],
    nearbyPlaces: [
      {
        name: "Railway Station",
        distance: "3.8 km",
      },
    ],
    latitude: 13.1149,
    longitude: 80.1451,
  },
];

export const locations = [
  "All Locations",
  "Avadi",
  "Poonamallee",
  "Thirumullaivoyal",
];

export const facingOptions = [
  "All Facing",
  "East",
  "West",
  "North",
  "South",
  "North-East",
  "North-West",
  "South-East",
  "South-West",
];

export const plotStatuses = [
  "All Status",
  "Available",
  "Reserved",
  "Sold",
];