import { notFound } from "next/navigation";

import { getPropertyDetailById } from "@/lib/data/property-details";

import { PropertyDetailsPage } from "./PropertyDetailsPage";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const property = getPropertyDetailById(id);

  if (!property) {
    notFound();
  }

  return <PropertyDetailsPage property={property} />;
}
