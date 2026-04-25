export function getWeatherLabel(code: number) {
  if (code === 0) return "Clear Sky";
  if (code <= 3) return "Cloudy";
  if (code <= 48) return "Foggy";
  if (code <= 67) return "Rainy";
  if (code <= 77) return "Snowy";
  if (code <= 82) return "Rain Showers";
  return "Stormy";
}