import { useState } from "react";
import { Box, Button, TextField } from "@mui/material";

function SearchBar({ onSearch }) {
  const [input, setInput] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!input.trim()) return;
    onSearch(input.trim());
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}
    >
      <TextField
        label="Enter city, zip code, or address"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        fullWidth
      />
      <Button type="submit" variant="contained" size="large">
        Search
      </Button>
    </Box>
  );
}

export default SearchBar;