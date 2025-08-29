
import dotenv from "dotenv";
import { getWeatherData, formatWeatherData, getCityFromArgs} from "./weather.js";



dotenv.config();

const main = async () => {
  const city = getCityFromArgs();

  if (!city) {
    console.log("Usage: node index.js <city-name>");
    return;
  }

  const apiKey = process.env.API_KEY;

  try {
    const data = await getWeatherData(city, apiKey);
    const formatted = formatWeatherData(data);
    console.log(formatted);
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
};

main();
