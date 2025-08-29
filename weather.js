import fetch from "node-fetch";

export const getWeatherData = async (city,apiKey) => {
  try {

    const baseUrl = "https://api.openweathermap.org/data/2.5/weather";
    const url = `${baseUrl}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    const response = await fetch (url);
    if(!response.ok) {
      if (response.status === 404) {
        throw new Error("City not found. Please check the name.");
      } else if (response.status === 401) {
        throw new Error("Invalid API Key. Check your .env file.");
      } else {
        throw new Error(`Error fetching weather data: ${response.statusText}`);
      }
    }

    const data = await response.json();
    return data;

  } catch (e) {
    throw new Error(e.message);
  }
}

export const formatWeatherData = (data) => {
  const city = data.name;
  const temp = data.main.temp;
  const description = data.weather[0].description;
  const humidity = data.main.humidity;

  return `
📍 City: ${city}
🌡️  Temperature: ${temp} °C
☁️  Weather: ${description}
💧 Humidity: ${humidity}%
  `;
};

export const getCityFromArgs = () => {
  const args = process.argv.slice(2);
  if (args.length === 0) {
     return null;
  } 

  return args.join("");
}