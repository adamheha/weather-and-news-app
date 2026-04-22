import { Grid, Typography } from "@mui/material";
import NewsCard from "./NewsCard";

function NewsSection({ news }) {
  if (!news?.length) return null;

  return (
    <>
      <Typography variant="h4" fontWeight="bold" sx={{ mt: 4, mb: 2 }}>
        Top News
      </Typography>
      <Grid container spacing={2}>
        {news.map((story) => (
          <Grid item xs={12} md={6} key={story.url}>
            <NewsCard story={story} />
          </Grid>
        ))}
      </Grid>
    </>
  );
}

export default NewsSection;