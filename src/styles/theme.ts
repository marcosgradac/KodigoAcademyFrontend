import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#7c3aed'
    },
    secondary: {
      main: '#06b6d4'
    },
    background: {
      default: '#07111f',
      paper: '#111c2e'
    },
    text: {
      primary: '#f8fafc',
      secondary: '#94a3b8'
    }
  },
  typography: {
    fontFamily: ['Inter', 'system-ui', 'Arial', 'sans-serif'].join(','),
    h1: {
      fontWeight: 800,
      letterSpacing: '-0.06em'
    },
    h2: {
      fontWeight: 800,
      letterSpacing: '-0.04em'
    },
    h3: {
      fontWeight: 800,
      letterSpacing: '-0.03em'
    },
    button: {
      textTransform: 'none',
      fontWeight: 700
    }
  },
  shape: {
    borderRadius: 18
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 22,
          paddingBlock: 11
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none'
        }
      }
    }
  }
});
