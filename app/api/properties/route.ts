import properties from "@/data/properties.json";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const saleMode = searchParams.get("saleMode");
  const usage = searchParams.get("usage");
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const search = searchParams.get("search");

  let list = properties;

  if (type) {
    list = list.filter((p) => p.type === type);
  }

  if (saleMode) {
    list = list.filter((p) => p.saleMode === saleMode);
  }

  if (usage) {
    list = list.filter((p) => p.usage === usage);
  }

  if (minPrice) {
    list = list.filter((p) => p.price >= Number(minPrice));
  }

  if (maxPrice) {
    list = list.filter((p) => p.price <= Number(maxPrice));
  }

  if (search) {
    const lowerSearch = search.toLowerCase();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(lowerSearch) ||
        p.locality.toLowerCase().includes(lowerSearch) ||
        p.city.toLowerCase().includes(lowerSearch)
    );
  }

  return NextResponse.json(list);
}
