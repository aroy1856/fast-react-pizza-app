export interface ReverseGeocodeResponse {
  city?: string;
  locality?: string;
  principalSubdivision?: string;
  countryName?: string;
  latitude?: number;
  longitude?: number;
  [key: string]: unknown;
  postcode?: string;
}

export async function getAddress({
  latitude,
  longitude,
}: {
  latitude: number;
  longitude: number;
}) {
  const res = await fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude.toString()}&longitude=${longitude.toString()}`,
  );
  if (!res.ok) throw Error('Failed getting address');

  const data = (await res.json()) as ReverseGeocodeResponse;

  return data;
}
