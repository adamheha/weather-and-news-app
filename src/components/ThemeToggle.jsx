import { FormControlLabel, Switch } from "@mui/material";

function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <FormControlLabel
      control={
        <Switch
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
        />
      }
      label="Dark Mode"
    />
  );
}

export default ThemeToggle;