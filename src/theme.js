import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#5E1B2A",
      dark: "#46121F",
      contrastText: "#FAF6EE",
    },
    secondary: {
      main: "#B08D57",
      contrastText: "#2B1A1C",
    },
    background: {
      default: "#FAF6EE",
      paper: "#FFFDF8",
    },
    text: {
      primary: "#2B1A1C",
      secondary: "#6F605C",
    },
    error: {
      main: "#B3261E",
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
    fontSize: 16,
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          minHeight: 44,
          borderRadius: 999,
          textTransform: "none",
          fontWeight: 600,
          fontFamily: '"Inter", system-ui, sans-serif',
        },
        containedPrimary: {
          backgroundColor: "#5E1B2A",
          "&:hover": {
            backgroundColor: "#46121F",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: "#FFFDF8",
          fontSize: "1rem",
          color: "#2B1A1C",
          "& input, & textarea": {
            fontSize: "1rem",
          },
          "& input::placeholder, & textarea::placeholder": {
            color: "#7B6553",
            opacity: 1,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#B08D57",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#5E1B2A",
            borderWidth: 2,
          },
        },
        notchedOutline: {
          borderColor: "#D8C7B1",
        },
      },
    },
    MuiInputAdornment: {
      styleOverrides: {
        root: {
          color: "#8A7367",
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          marginLeft: 4,
          fontSize: "0.8125rem",
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: "#FFFDF8",
          border: "1px solid #E6D8C3",
          borderRadius: 12,
          boxShadow: "0 18px 40px -24px rgba(52, 16, 26, 0.45)",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: "0.95rem",
          "&.Mui-selected": {
            backgroundColor: "#F2E8D8",
          },
          "&.Mui-selected:hover": {
            backgroundColor: "#EFE6D8",
          },
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        bar: {
          backgroundColor: "#5E1B2A",
        },
      },
    },
  },
});
