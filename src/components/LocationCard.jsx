import { Card, CardContent, Typography } from "@mui/material";

function LocationCard({ location }) {
  return (
    <Card sx={{ mt: 3, borderRadius: 4 }}>
      <CardContent>
        <Typography variant="h5" fontWeight="bold">
          {location.name}, {location.state ? `${location.state}, ` : ""}
          {location.country}
        </Typography>
        <Typography>
          Latitude: {location.lat} | Longitude: {location.lon}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default LocationCard;