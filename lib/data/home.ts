export const featuredProperties = [
  {
    id: "prop-1",
    title: "Urban Loft in New York",
    location: "Manhattan, New York",
    price: "$4,200/mo",
    image: "/images/properties/type-property-villa.jpg",
  },
  {
    id: "prop-2",
    title: "Modern Villa in California",
    location: "Beverly Hills, California",
    price: "$8,500/mo",
    image: "/images/properties/type-property-flats.jpg",
  },
  {
    id: "prop-3",
    title: "Lake View Residence",
    location: "Austin, Texas",
    price: "$3,900/mo",
    image: "/images/properties/type-property-apartments.jpg",
  },
  {
    id: "prop-4",
    title: "Minimal Downtown Apartment",
    location: "Chicago, Illinois",
    price: "$2,750/mo",
    image: "/images/properties/type-property-villa.jpg",
  },
] as const;

export const propertyTypes = [
  {
    id: "type-villas",
    label: "Villas",
    image: "/images/properties/type-property-villa.jpg",
  },
  {
    id: "type-flats",
    label: "Flats",
    image: "/images/properties/type-property-flats.jpg",
  },
  {
    id: "type-apartments",
    label: "Apartments",
    image: "/images/properties/type-property-apartments.jpg",
  },
  {
    id: "type-house",
    label: "House",
    image: "/images/properties/type-property-villa.jpg",
  },
] as const;

export const clientTestimonials = [
  {
    id: "quote-1",
    name: "Ava Thompson",
    role: "Home Buyer",
    quote:
      "Paradise made the process simple and fast. The team understood exactly what we needed and helped us close in record time.",
  },
  {
    id: "quote-2",
    name: "Liam Carter",
    role: "Property Investor",
    quote:
      "I have worked with many brokers, but this team delivers clear communication, strong market insight, and reliable outcomes.",
  },
  {
    id: "quote-3",
    name: "Sophia Reynolds",
    role: "First-time Buyer",
    quote:
      "From shortlist to paperwork, every step felt guided. I always knew what was next and never felt overwhelmed.",
  },
] as const;
