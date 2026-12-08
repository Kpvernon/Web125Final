// Images must be imported so Vite bundles them and gives back a real URL.
// A plain string like '../assets/x.jpg' isn't processed by Vite, and the browser
// resolves it against the page URL, not this file, so it 404s.
import sunnyImage from '../assets/background-sunny.jpg'
import partlyCloudyImage from '../assets/background-partlycloudy.jpg'
import cloudyImage from '../assets/background-cloudy.jpg'
import overcastImage from '../assets/background-overcast.jpg'
import rainImage from '../assets/background-rain.jpg'
import snowImage from '../assets/background-snow.jpg'
import thunderstormImage from '../assets/background-thunderstorm.jpg'

const BACKGROUND_IMAGES = {
  sunny: sunnyImage,
  partlycloudy: partlyCloudyImage,
  cloudy: cloudyImage,
  overcast: overcastImage,
  rain: rainImage,
  snow: snowImage,
  thunderstorm: thunderstormImage,
}

// Groups weatherapi.com condition codes by the background image they should use
// https://www.weatherapi.com/docs/weather_conditions.json
const BACKGROUND_CODES = {
  sunny: [1000],
  partlycloudy: [1003],
  cloudy: [1006],
  // Overcast also covers anything that hides the sky: haze, dust, mist, smoke, smog, fog
  overcast: [
    1009, 1012, 1015, 1018, 1021, 1024, 1027, 1030, 1033, 1036, 1039, 1042, 1045, 1048, 1135, 1147,
  ],
  // Rain, drizzle, freezing rain, and rain showers
  rain: [
    1063, 1072, 1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1240, 1243,
    1246,
  ],
  // Snow, sleet, blizzards, and ice pellets
  snow: [
    1066, 1069, 1114, 1117, 1204, 1207, 1210, 1213, 1216, 1219, 1222, 1225, 1237, 1249, 1252, 1255,
    1258, 1261, 1264,
  ],
  thunderstorm: [1087, 1273, 1276, 1279, 1282],
}

const getBackgroundName = (code) => {
  const match = Object.entries(BACKGROUND_CODES).find(([, codes]) => codes.includes(code))
  if (!match) return null
  return match[0]
}

// Returns the image URL for a condition, or null to fall back to the day/night gradient
const getWeatherBackground = (code, isDay) => {
  const backgroundName = getBackgroundName(code)
  if (!backgroundName) return null

  // Code 1000 at night is "Clear", so a sunny image would look wrong
  if (backgroundName === 'sunny') return null

  return BACKGROUND_IMAGES[backgroundName]
}

export default getWeatherBackground
