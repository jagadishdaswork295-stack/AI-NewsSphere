import axios from "axios";

const GDELT_URL =
  "https://api.gdeltproject.org/api/v2/doc/doc";

export async function fetchFromGDELT(query: string) {
  const url = `${GDELT_URL}?query=${encodeURIComponent(
    query
  )}&mode=artlist&format=json&maxrecords=50&sort=HybridRel`;

  const res = await axios.get(url, { timeout: 10000 });

  return res.data?.articles || [];
}
