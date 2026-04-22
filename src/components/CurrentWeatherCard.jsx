import { Card, CardContent, Typography, Box } from "@mui/material";
import { getWeatherIconUrl } from "../services/weatherApi";

function CurrentWeatherCard({ current }) {
  if (!current) return null;

  const icon = current.weather?.[0]?.icon;
  const description = current.weather?.[0]?.description;

  return (
    <Card sx={{ mt: 3, borderRadius: 4 }}>
      <CardContent>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Current Weather
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <img src={getWeatherIconUrl(icon)} alt={description} />
          <Box>
            <Typography variant="h4">{Math.round(current.main.temp)}°F</Typography>
            <Typography sx={{ textTransform: "capitalize" }}>
              {description}
            </Typography>
            <Typography>Humidity: {current.main.humidity}%</Typography>
            <Typography>Wind: {Math.round(current.wind.speed)} mph</Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default CurrentWeatherCard;