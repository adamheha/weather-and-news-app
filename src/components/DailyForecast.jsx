import { Card, CardContent, Typography, Box, Stack } from "@mui/material";
import { getWeatherIconUrl } from "../services/weatherApi";

function DailyForecast({ daily }) {
  if (!daily?.length) return null;

  const onePerDay = daily.filter((item, index, arr) => {
    const day = new Date(item.dt * 1000).toLocaleDateString();
    return index === arr.findIndex(
      (entry) => new Date(entry.dt * 1000).toLocaleDateString() === day
    );
  }).slice(0, 5);

  return (
    <Card sx={{ mt: 3, borderRadius: 4 }}>
      <CardContent>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Daily Forecast
        </Typography>
        <Stack spacing={2}>
          {onePerDay.map((day) => (
            <Box
              key={day.dt}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                p: 2,
                borderRadius: 3,
                bgcolor: "action.hover",
              }}
            >
              <Typography sx={{ width: 120 }}>
                {new Date(day.dt * 1000).toLocaleDateString([], {
                  weekday: "long",
                })}
              </Typography>

              <img
                src={getWeatherIconUrl(day.weather?.[0]?.icon)}
                alt={day.weather?.[0]?.description || "weather icon"}
              />

              <Typography sx={{ textTransform: "capitalize", flex: 1, ml: 2 }}>
                {day.weather?.[0]?.description}
              </Typography>

              <Typography>{Math.round(day.main.temp)}°F</Typography>
            </Box>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}

export default DailyForecast;