import { getWeatherLabel } from "../lib/weatherCode";

type Props = {
  day: string;
  max: number;
  min: number;
  code: number;
};

export default function ForecastCard({ day, max, min, code }: Props) {
  return (
    <div className="bg-white/20 backdrop-blur p-4 rounded-xl text-center text-white w-28">
      <p className="text-sm font-semibold">{day}</p>

      <p className="text-xs mt-2">{getWeatherLabel(code)}</p>

      <p className="text-lg font-bold mt-2">{Math.round(max)}°</p>
      <p className="text-xs opacity-80">{Math.round(min)}°</p>
    </div>
  );
}