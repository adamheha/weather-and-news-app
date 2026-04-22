const WEATHER_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export async function getCoordinates(query) {
  const trimmed = query.trim();

  const isZip = /^\d{5}$/.test(trimmed);

  let url;

  if (isZip) {
    url = new URL("https://api.openweathermap.org/geo/1.0/zip");
    url.searchParams.append("zip", `${trimmed},US`);
    url.searchParams.append("appid", WEATHER_KEY);

    const res = await fetch(url);
    const data = await res.json();

    if (!res.ok) {
      throw new Error(`Failed to fetch coordinates. Status: ${res.status}`);
    }

    return {
      name: data.name,
      lat: data.lat,
      lon: data.lon,
      country: data.country,
      state: data.state || "",
    };
  } else {
    url = new URL("https://api.openweathermap.org/geo/1.0/direct");
    url.searchParams.append("q", trimmed);
    url.searchParams.append("limit", "1");
    url.searchParams.append("appid", WEATHER_KEY);

    const res = await fetch(url);
    const data = await res.json();

    if (!res.ok) {
      throw new Error(`Failed to fetch coordinates. Status: ${res.status}`);
    }

    if (!data.length) {
      throw new Error("No matching location found.");
    }

    return data[0];
  }
}

export async function getCurrentWeather(lat, lon) {
  const url = new URL("https://api.openweathermap.org/data/2.5/weather");
  url.searchParams.append("lat", lat);
  url.searchParams.append("lon", lon);
  url.searchParams.append("units", "imperial");
  url.searchParams.append("appid", WEATHER_KEY);

  const res = await fetch(url);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(`Failed to fetch current weather. Status: ${res.status}`);
  }

  return data;
}

export async function getForecast(lat, lon) {
  const url = new URL("https://api.openweathermap.org/data/2.5/forecast");
  url.searchParams.append("lat", lat);
  url.searchParams.append("lon", lon);
  url.searchParams.append("units", "imperial");
  url.searchParams.append("appid", WEATHER_KEY);

  const res = await fetch(url);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(`Failed to fetch forecast. Status: ${res.status}`);
  }

  return data;
}

export function getWeatherIconUrl(iconCode) {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}