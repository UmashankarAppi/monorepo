import { createTheme } from "@mui/material/styles";
import { colors, typography } from "./tokens";

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: colors.primary },
    secondary: { main: colors.secondary },
    error: { main: colors.error },
    background: { default: colors.background.light },
    text: { primary: colors.text.light },
  },
  typography,
  components:{
    MuiButton:{
      styleOverrides:{
        root:{
          textTransform:"none",
          backgroundColor:colors.primary,
          color:colors.text.light,
          "&:hover":{
            backgroundColor:colors.primaryHover
          }
        }
      }
    }
  }
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: colors.primary },
    secondary: { main: colors.secondary },
    error: { main: colors.error },
    background: { default: colors.background.dark },
    text: { primary: colors.text.dark },
  },
  typography,
});
