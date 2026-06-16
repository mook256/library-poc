import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import App from './App.tsx'
import './index.css'

const theme = createTheme({
  palette: {
    primary: {
      main: '#1a6fd4',
      dark: '#1559b0',
      light: '#60a5fa',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#7c3aed',
      contrastText: '#ffffff',
    },
    error: {
      main: '#dc2626',
      contrastText: '#ffffff',
    },
    success: {
      main: '#16a34a',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f0f4fa',
      paper: '#ffffff',
    },
    text: {
      primary: '#0f1e35',
      secondary: '#536479',
    },
    divider: '#e2eaf3',
  },
  typography: {
    fontFamily: '"Sarabun", sans-serif',
    h5: {
      fontFamily: '"Noto Serif Thai", "Sarabun", sans-serif',
      fontWeight: 700,
    },
    h6: {
      fontFamily: '"Noto Serif Thai", "Sarabun", sans-serif',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 10,
          fontWeight: 600,
          letterSpacing: '0.01em',
          transition: 'all 0.2s ease',
          '&.MuiButton-containedPrimary': {
            background: 'linear-gradient(135deg, #1a6fd4 0%, #2d88e8 100%)',
            boxShadow: '0 2px 8px rgba(26, 111, 212, 0.28)',
            '&:hover': {
              background: 'linear-gradient(135deg, #1559b0 0%, #1a6fd4 100%)',
              boxShadow: '0 4px 16px rgba(26, 111, 212, 0.38)',
              transform: 'translateY(-1px)',
            },
            '&:active': { transform: 'translateY(0)' },
          },
          '&.MuiButton-containedError': {
            background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
            boxShadow: '0 2px 8px rgba(220, 38, 38, 0.22)',
            '&:hover': {
              background: 'linear-gradient(135deg, #b91c1c 0%, #dc2626 100%)',
              boxShadow: '0 4px 16px rgba(220, 38, 38, 0.32)',
              transform: 'translateY(-1px)',
            },
            '&:active': { transform: 'translateY(0)' },
          },
          '&.MuiButton-containedSuccess': {
            background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
            boxShadow: '0 2px 8px rgba(22, 163, 74, 0.28)',
            '&:hover': {
              background: 'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
              boxShadow: '0 4px 16px rgba(22, 163, 74, 0.36)',
              transform: 'translateY(-1px)',
            },
            '&:active': { transform: 'translateY(0)' },
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(15,30,53,0.07)',
        },
        outlined: {
          border: '1px solid rgba(15, 30, 53, 0.09)',
          boxShadow: 'none',
        },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            backgroundColor: '#f8fafd',
            transition: 'background-color 0.2s, box-shadow 0.2s',
            '&:hover': {
              backgroundColor: '#ffffff',
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#93c5fd',
              },
            },
            '&.Mui-focused': {
              backgroundColor: '#ffffff',
              boxShadow: '0 0 0 3px rgba(26, 111, 212, 0.1)',
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#1a6fd4',
                borderWidth: '1.5px',
              },
            },
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: '#edf2f9',
          padding: '14px 16px',
          fontSize: '0.875rem',
        },
        head: {
          backgroundColor: '#f6f9fc',
          fontWeight: 600,
          fontSize: '0.7rem',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: '#536479',
          padding: '12px 16px',
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: 'background-color 0.15s ease',
          '&.MuiTableRow-hover:hover': {
            backgroundColor: '#f5f9ff',
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 20,
          boxShadow: '0 20px 60px rgba(15, 30, 53, 0.16)',
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontSize: '0.75rem',
          borderRadius: 6,
          backgroundColor: '#1e293b',
        },
      },
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>,
)
