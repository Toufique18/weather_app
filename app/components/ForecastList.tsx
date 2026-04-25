import ForecastCard from "./ForecastCard";

type Props = {
  data: any;
};

export default function ForecastList({ data }: Props) {
  const days = data.daily.time;
  const maxTemps = data.daily.temperature_2m_max;
  const minTemps = data.daily.temperature_2m_min;
  const codes = data.daily.weathercode;

  return (
    <div className="mt-10">
      <h2 className="text-white text-xl font-bold mb-4">
        5-Day Forecast
      </h2>

      <div className="flex gap-3 overflow-x-auto">
        {days.map((day: string, i: number) => (
          <ForecastCard
            key={day}
            day={new Date(day).toLocaleDateString("en-US", {
              weekday: "short",
            })}
            max={maxTemps[i]}
            min={minTemps[i]}
            code={codes[i]}
          />
        ))}
      </div>
    </div>
  );
}