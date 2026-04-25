export async function getForecast(lat: number, lon: number) {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch forecast");
  }

  return res.json();
}