export type PropertyListing = {
  id: string;
  title: string;
  price: string;
  image: string;
};

const listingImages = [
  "/images/png/property-wilde-silang-villa.jpg",
  "/images/png/property-gables-premium-apartment.jpg",
  "/images/png/property-henderson-evil-villa.jpg",
  "/images/png/property-hedera-athens-house.jpg",
  "/images/png/property-holmeswood-wooden-villa.jpg",
  "/images/png/property-birchwood-house.jpg",
  "/images/png/property-sloppy-camas-villa.jpg",
  "/images/png/property-beech-tree-cottage.jpg",
] as const;

const pageOne: Omit<PropertyListing, "id" | "image">[] = [
  { title: "Wilde Silang Villa", price: "$250,0000" },
  { title: "The Gables Premium Apartment", price: "$180,0000" },
  { title: "Henderson Evil Villa", price: "$430,9000" },
  { title: "Hedera Athens House", price: "$175,0890" },
  { title: "Holmeswood Wooden Villa", price: "$540,8900" },
  { title: "Birchwood House", price: "$320,0000" },
  { title: "Sloppy Camas Villa", price: "$420,8500" },
  { title: "Beech Tree Cottage", price: "$345,9000" },
];

const pageTwo: Omit<PropertyListing, "id" | "image">[] = [
  { title: "Ridgepoint Horizon Estate", price: "$265,0000" },
  { title: "Steelbridge Skyline Residences", price: "$195,7500" },
  { title: "Foundry Crest Manor", price: "$445,3000" },
  { title: "Harborline Urban House", price: "$185,9900" },
  { title: "Granite Peak Villa", price: "$560,1100" },
  { title: "Riverton Frame House", price: "$338,4500" },
  { title: "Oakline Court Residence", price: "$439,2600" },
  { title: "Summit Forge Cottage", price: "$359,9000" },
];

const pageThree: Omit<PropertyListing, "id" | "image">[] = [
  { title: "Axis Pointe Villa", price: "$279,4500" },
  { title: "Millstone Grand Apartment", price: "$205,8800" },
  { title: "Ironwood Terrace House", price: "$468,2000" },
  { title: "Northgate Canvas Home", price: "$199,5000" },
  { title: "Brassfield Panorama Villa", price: "$589,0000" },
  { title: "Cedarline Brick House", price: "$348,6200" },
  { title: "Rivet Grove Residence", price: "$452,7700" },
  { title: "Stonebeam Corner Cottage", price: "$371,9400" },
];

function mapPageToListings(page: Omit<PropertyListing, "id" | "image">[], pageId: string): PropertyListing[] {
  return page.map((listing, index) => ({
    id: `${pageId}-${index + 1}`,
    title: listing.title,
    price: listing.price,
    image: listingImages[index],
  }));
}

export const propertyListings: PropertyListing[] = [
  ...mapPageToListings(pageOne, "p1"),
  ...mapPageToListings(pageTwo, "p2"),
  ...mapPageToListings(pageThree, "p3"),
];
