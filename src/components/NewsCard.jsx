import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
} from "@mui/material";

function NewsCard({ story }) {
  const image = story.multimedia?.[0]?.url;

  return (
    <Card sx={{ height: "100%", borderRadius: 4 }}>
      {image ? (
        <CardMedia component="img" height="200" image={image} alt={story.title} />
      ) : null}
      <CardContent>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          {story.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {story.byline || "No author listed"}
        </Typography>
        <Typography variant="body2" sx={{ mb: 2 }}>
          {story.abstract}
        </Typography>
        <Button
          variant="outlined"
          href={story.url}
          target="_blank"
          rel="noreferrer"
        >
          Read Story
        </Button>
      </CardContent>
    </Card>
  );
}

export default NewsCard;