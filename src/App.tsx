import { createTheme, PaletteMode, ThemeProvider } from '@mui/material'
import { SnackbarProvider } from 'notistack'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes/router'
import { useLayout } from './utils/layoutProvider'

const App = () => {
  const { theme } = useLayout()
  const muitheme = createTheme({
    palette: {
      mode: theme as PaletteMode,
      primary: {
        main: 'rgb(var(--primary-color)/1)',
        contrastText: '#fff'
      }
    },
    components: {
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: '12px'
          }
        }
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '32px',
            fontSize: '14px',
            fontStyle: 'normal'
          }
        }
      },
      MuiCheckbox: {
        styleOverrides: {
          root: {
            borderRadius: '12px',
            '& .MuiSvgIcon-root': {
              fontSize: 24 // Customize check icon size
            }
          }
        }
      }
    }
  })
  return (
    <ThemeProvider theme={muitheme}>
      <SnackbarProvider maxSnack={3}>
        <RouterProvider router={router} />
      </SnackbarProvider>
    </ThemeProvider>
  )
}

export default App
