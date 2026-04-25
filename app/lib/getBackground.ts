export function getBackground(temp: number) {
  if (temp > 30) return "from-yellow-400 via-orange-500 to-red-500";
  if (temp > 20) return "from-blue-400 via-sky-500 to-indigo-700";
  if (temp > 10) return "from-gray-400 via-blue-500 to-indigo-900";
  return "from-indigo-900 via-purple-900 to-black";
}