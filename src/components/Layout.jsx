import { useMemo, useState } from "react";
import {
  Box,
  Container,
  CssBaseline,
  Typography,
  ThemeProvider,
  createTheme,
  Paper,
} from "@mui/material";
import SearchBar from "./SearchBar";
import LocationCard from "./LocationCard";
import CurrentWeatherCard from "./CurrentWeatherCard";
import HourlyForecast from "./HourlyForecast";
import DailyForecast from "./DailyForecast";
import NewsSection from "./NewsSection";
import ErrorMessage from "./ErrorMessage";
import LoadingSpinner from "./LoadingSpinner";
import ThemeToggle from "./ThemeToggle";
import {
  getCoordinates,
  getCurrentWeather,
  getForecast,
} from "../services/weatherApi";
import { getTopStories } from "../services/newsApi";

function Layout() {
  const [location, setLocation] = useState(null);
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [news, setNews] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? "dark" : "light",
          primary: { main: "#7c4dff" },
          secondary: { main: "#29b6f6" },
        },
      }),
    [darkMode]
  );

  async function handleSearch(query) {
    try {
      setIsLoading(true);
      setError("");

      const coords = await getCoordinates(query);
      setLocation(coords);

      const current = await getCurrentWeather(coords.lat, coords.lon);
      setCurrentWeather(current);

      const forecast = await getForecast(coords.lat, coords.lon);
      setForecastData(forecast);

      const stories = await getTopStories();
      setNews(stories);
    } catch (err) {
      setError(err.message);
      setLocation(null);
      setCurrentWeather(null);
      setForecastData(null);
      setNews([]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h3" fontWeight="bold">
            Weather + News App
          </Typography>
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </Box>

        <Paper sx={{ p: 3, borderRadius: 4 }}>
          <SearchBar onSearch={handleSearch} />
        </Paper>

        {error ? <ErrorMessage message={error} /> : null}
        {isLoading ? <LoadingSpinner /> : null}

        {location && !isLoading ? (
          <>
            <LocationCard location={location} />
            <CurrentWeatherCard current={currentWeather} />
            <HourlyForecast hourly={forecastData?.list?.slice(0, 8)} />
            <DailyForecast daily={forecastData?.list} />
            <NewsSection news={news} />
          </>
        ) : null}
      </Container>
    </ThemeProvider>
  );
}

export default Layout;