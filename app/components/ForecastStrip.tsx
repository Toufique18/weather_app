import { motion } from "framer-motion";

export default function ForecastStrip({ data }: any) {
  if (!data?.daily) return null;

  const { time, temperature_2m_max, temperature_2m_min } = data.daily;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mt-12 w-full max-w-md mx-auto"
    >
      <h3 className="text-xs opacity-60 mb-3">5-DAY FORECAST</h3>

      <div className="flex gap-4 overflow-x-auto pb-3">
        {time.map((day: string, i: number) => (
          <motion.div
            key={day}
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center min-w-[70px] bg-white/10 backdrop-blur-xl rounded-2xl p-3"
          >
            <p className="text-xs opacity-70">
              {new Date(day).toLocaleDateString("en", {
                weekday: "short",
              })}
            </p>

            <p className="text-lg font-bold mt-1">
              {Math.round(temperature_2m_max[i])}°
            </p>

            <p className="text-xs opacity-60">
              {Math.round(temperature_2m_min[i])}°
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}