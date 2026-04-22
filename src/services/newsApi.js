const NYT_KEY = import.meta.env.VITE_NYT_API_KEY;

export async function getTopStories() {
  const url = new URL("https://api.nytimes.com/svc/topstories/v2/home.json");
  url.searchParams.append("api-key", NYT_KEY);

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to fetch news.");
  }

  const data = await res.json();
  return data.results.slice(0, 5);
}