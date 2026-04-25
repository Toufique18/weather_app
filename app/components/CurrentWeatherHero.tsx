import { motion } from "framer-motion";

export default function CurrentWeatherHero({ weather }: any) {
  if (!weather?.main) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="text-center mt-16"
    >
      <h2 className="text-3xl font-light opacity-90">
        {weather.name}
      </h2>

      <motion.h1
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-8xl font-thin mt-2"
      >
        {Math.round(weather.main.temp)}°
      </motion.h1>

      <p className="text-xl mt-2 capitalize opacity-80">
        {weather.weather?.[0]?.description}
      </p>
    </motion.div>
  );
}