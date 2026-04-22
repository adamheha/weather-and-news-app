import { Card, CardContent, Typography, Box, Stack } from "@mui/material";
import { getWeatherIconUrl } from "../services/weatherApi";

function HourlyForecast({ hourly }) {
  if (!hourly?.length) return null;

  return (
    <Card sx={{ mt: 3, borderRadius: 4 }}>
      <CardContent>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Next 24 Hours
        </Typography>
        <Stack direction="row" spacing={2} sx={{ overflowX: "auto", py: 1 }}>
          {hourly.map((hour) => (
            <Box
              key={hour.dt}
              sx={{
                minWidth: 100,
                textAlign: "center",
                p: 1,
                borderRadius: 3,
                bgcolor: "action.hover",
              }}
            >
              <Typography>
                {new Date(hour.dt * 1000).toLocaleTimeString([], {
                  hour: "numeric",
                })}
              </Typography>
              <img
                src={getWeatherIconUrl(hour.weather?.[0]?.icon)}
                alt={hour.weather?.[0]?.description || "weather icon"}
              />
              <Typography>{Math.round(hour.main.temp)}°F</Typography>
            </Box>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}

export default HourlyForecast;