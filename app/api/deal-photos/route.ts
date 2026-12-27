import { NextRequest, NextResponse } from "next/server";
import { DEALS } from "@/data/deals";

export const revalidate = 86400; // Cache real photo lookups for 24 hours

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q");
  const dealId = request.nextUrl.searchParams.get("id");

  const matchedDeal = DEALS.find((d) => d.id === dealId);
  const fallbackUrl = matchedDeal?.photoUrl ?? DEALS[0].photoUrl;
  const searchQuery = query || matchedDeal?.photoQuery || "crispy fried chicken";

  const apiKey = process.env.PEXELS_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      url: fallbackUrl,
      source: "curated-pexels",
    });
  }

  try {
    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(
        searchQuery
      )}&orientation=landscape&per_page=1`,
      {
        headers: { Authorization: apiKey },
        next: { revalidate: 86400 },
      }
    );

    if (!res.ok) {
      return NextResponse.json({ url: fallbackUrl, source: "curated-pexels" });
    }

    const data = await res.json();
    const photo = data?.photos?.[0];

    if (!photo?.src?.large) {
      return NextResponse.json({ url: fallbackUrl, source: "curated-pexels" });
    }

    return NextResponse.json({
      url: photo.src.large,
      photographer: photo.photographer,
      photographerUrl: photo.photographer_url,
      source: "pexels-api",
    });
  } catch {
    return NextResponse.json({ url: fallbackUrl, source: "curated-pexels" });
  }
}
