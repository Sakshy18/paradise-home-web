import { propertyListings } from "@/lib/data/properties";

export type PropertyTabId = "descriptions" | "features" | "mortgage-calculator" | "book-home-tour";

export type PropertyDetailSpec = {
  id: string;
  title: string;
  price: string;
  address: string;
  heroImage: string;
  locationImage: string;
  descriptionParagraphs: string[];
  detailsRows: Array<{
    leftLabel: string;
    leftValue: string;
    rightLabel: string;
    rightValue: string;
  }>;
  features: string[];
  mortgage: {
    propertyPrice: string;
    downPayment: string;
    interestRate: string;
    loanTermYears: string;
    monthlyEstimate: string;
  };
  tour: {
    availableDays: string[];
    timeSlots: string[];
  };
  similarProperties: Array<{
    id: string;
    title: string;
    price: string;
    image: string;
  }>;
  agent: {
    name: string;
    role: string;
    avatar: string;
    formDefaults: {
      name: string;
      email: string;
      phone: string;
    };
  };
};

const basePropertySpec: Omit<PropertyDetailSpec, "id" | "title" | "price"> = {
  address: "4140 Parker Rd. Allentown, New Mexico 31134",
  heroImage: "/images/png/property-details-hero.jpg",
  locationImage: "/images/png/property-details-map.jpg",
  descriptionParagraphs: [
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages.",
    "If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable.",
  ],
  detailsRows: [
    { leftLabel: "Built Up Area (sqft):", leftValue: "5800 sqft", rightLabel: "Dimensions", rightValue: "50X60" },
    { leftLabel: "Carpet Area (sqft)", leftValue: "5350 asqft", rightLabel: "Built Year", rightValue: "2023" },
    { leftLabel: "Property Category", leftValue: "Villa", rightLabel: "Property Status", rightValue: "Ready To Move" },
    { leftLabel: "Bedrooms", leftValue: "6", rightLabel: "Bathrooms", rightValue: "8" },
    { leftLabel: "Balcony", leftValue: "3", rightLabel: "Parking", rightValue: "2 Car Parking" },
  ],
  features: [
    "Sea-facing living room with panoramic glazing",
    "Smart-home automation for lighting and security",
    "Solid hardwood flooring across all bedrooms",
    "Imported marble kitchen counters and backsplash",
    "Private rooftop lounge with pergola and grill",
    "Dual-car enclosed parking with EV charging",
    "Dedicated home office and sound-insulated media room",
    "24/7 gated security and monitored surveillance",
  ],
  mortgage: {
    propertyPrice: "5408900",
    downPayment: "20",
    interestRate: "7.25",
    loanTermYears: "30",
    monthlyEstimate: "$29,531",
  },
  tour: {
    availableDays: ["Monday", "Wednesday", "Friday", "Saturday"],
    timeSlots: ["10:00 AM", "01:00 PM", "03:30 PM", "06:00 PM"],
  },
  similarProperties: [
    {
      id: "p1-3",
      title: "Henderson Evil Villa",
      price: "$430,9000",
      image: "/images/png/property-details-similar-1.jpg",
    },
    {
      id: "p1-4",
      title: "Hedera Athens House",
      price: "$175,0890",
      image: "/images/png/property-details-similar-2.jpg",
    },
  ],
  agent: {
    name: "Darrell Steward",
    role: "Real Estate Agent",
    avatar: "/images/png/property-details-agent.jpg",
    formDefaults: {
      name: "Alexa Smith",
      email: "alexa.smith@example.com",
      phone: "(406) 555-0120",
    },
  },
};

export function getPropertyDetailById(id: string): PropertyDetailSpec | null {
  const listing = propertyListings.find((item) => item.id === id);
  if (!listing) {
    return null;
  }

  return {
    id: listing.id,
    title: listing.title,
    price: listing.price,
    ...basePropertySpec,
  };
}
