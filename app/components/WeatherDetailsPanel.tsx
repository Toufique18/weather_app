import { motion } from "framer-motion";

export default function WeatherDetailsPanel({ weather }: any) {
  if (!weather?.main) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mt-12 w-full max-w-md mx-auto bg-white/10 backdrop-blur-2xl rounded-3xl p-5 grid grid-cols-2 gap-5"
    >
      <div>
        <p className="text-xs opacity-60">FEELS LIKE</p>
        <p className="text-lg">{Math.round(weather.main.feels_like)}°</p>
      </div>

      <div>
        <p className="text-xs opacity-60">HUMIDITY</p>
        <p className="text-lg">{weather.main.humidity}%</p>
      </div>

      <div>
        <p className="text-xs opacity-60">WIND</p>
        <p className="text-lg">{weather.wind.speed} m/s</p>
      </div>

      <div>
        <p className="text-xs opacity-60">PRESSURE</p>
        <p className="text-lg">{weather.main.pressure}</p>
      </div>
    </motion.div>
  );
}