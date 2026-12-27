
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';

export const ColorModeContext = React.createContext({
  mode: 'light',
  toggleColorMode: () => {}
});

export default function AppTheme({ children }) {
  const [mode, setMode] = React.useState('light');

  const toggleColorMode = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: mode === 'light' ? '#9B2C2C' : '#F0A35E'
          },
          secondary: {
            main: '#D98952'
          },
          background: {
            default: mode === 'light' ? '#FAF3E7' : '#241C19',
            paper: mode === 'light' ? '#FFFDF8' : '#352923'
          },
          text: {
            primary: mode === 'light' ? '#3B261E' : '#FFF3E6',
            secondary: mode === 'light' ? '#795548' : '#D7BBA8'
          }
        },
        shape: {
          borderRadius: 12
        },
        typography: {
          fontFamily: '"Noto Sans Armenian", "Arial", sans-serif',
          h4: {
            fontWeight: 700
          },
          h5: {
            fontWeight: 700
          },
          button: {
            textTransform: 'none',
            fontWeight: 600
          }
        },
        components: {
          MuiButton: {
            styleOverrides: {
              root: {
                borderRadius: 10
              }
            }
          },
          MuiTextField: {
            defaultProps: {
              variant: 'outlined'
            }
          },
          MuiOutlinedInput: {
            styleOverrides: {
              root: {
                borderRadius: 10
              }
            }
          }
        }
      }),
    [mode]
  );

  const contextValue = React.useMemo(
    () => ({ mode, toggleColorMode }),
    [mode]
  );

  return (
    <ColorModeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
