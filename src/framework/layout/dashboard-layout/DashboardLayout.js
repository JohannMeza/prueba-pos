import * as React from 'react';
import * as locales from '@mui/material/locale';
import { Toolbar, Box, Divider, Typography, IconButton, Container, MenuItem, Menu, Link, Stack, Grid } from '@mui/material';
import { styled, createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import { MenuLayout } from './MenuLayout';
import { SecurityUtil } from '../../../util/SecurityUtil';
import ContainerLayout from '../ContainerLayout';
import Controls from '../../components/Controls';
import { ICON } from '../../components/form/icons/Icons';

const Copyright = () => {
  return (
    <div style={{clear: 'both', position: 'absolute', bottom: 0, minHeight: '30px', width: '100%'}}>
        <Grid container >
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                <Typography variant="body2" color="text.secondary">
                  {'Copyright © '}
                  <Link color="inherit"> Your Website </Link>{' '} {new Date().getFullYear()}
                </Typography>
            </Stack>               
          </Grid>
        </Grid>
    </div>
    
    
  );
}

const drawerWidth = 260;

const AppBar = styled(MuiAppBar, { shouldForwardProp: (prop) => prop !== 'open' })(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: '#070942',
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    backgroundColor: '#070942',
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme, open }) => ({
    '& .MuiDrawer-paper': {
      position: 'relative',
      whiteSpace: 'nowrap',
      backgroundColor: '#EBECFF',
      width: drawerWidth,
      overflowY: 'scroll',
      height: '100vh',
      [theme.breakpoints.up('sm')]: {
        width: drawerWidth,
      },
      transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
      }),
      boxSizing: 'border-box',
      ...(!open && {
        overflowX: 'hidden',
        overflowY: 'hidden',
        transition: theme.transitions.create('width', {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.leavingScreen,
        }),
        width: '53px',
        [theme.breakpoints.up('sm')]: {
          width: '53px',
        },
      }),
    },
  }),
);

export const DashboardLayout = () => {
  const [ open, setOpen ] = React.useState(false);
  const [ mode, setMode ] = React.useState(true)
  const [ anchorEl, setAnchorEl ] = React.useState(null);

  const opcion = localStorage.getItem('opcion_name');

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMenuBar = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const theme = React.useMemo( () =>
      createTheme({
        palette: {
          mode: mode ? 'light' :'dark',
        },
      }, locales['esES']), [mode ? 'light' :'dark'],
  );

  const toggleDrawer = () => {
    setOpen(!open);
  };

  const handleTheme = () => {
    setMode(!mode);
  }

  const logout = () => SecurityUtil.setLogout();

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        <AppBar position="absolute" open={open}>
          <Toolbar sx={{ pr: '24px', }} variant="dense">
            <IconButton edge="start" color="inherit" onClick={toggleDrawer}
              sx={{
                marginRight: '36px',
                ...(open && { display: 'none' }),
              }}
            >
              {ICON.MENU}
            </IconButton>
            <Typography component="h1" variant="h6" color="inherit" noWrap sx={{ flexGrow: 1 }} >
              {opcion?.toUpperCase() || ''}
            </Typography>
            <Controls.ButtonIconComponent title="Tema" onClick={handleTheme} color="inherit" icon={mode ? ICON.LIGHT : ICON.DARK}/>
            <Controls.ButtonIconComponent title="Usuario" onClick={handleMenuBar} color="inherit" icon={ICON.ACCOUNT}/>
              <Menu id="basic-menu" anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose} >
                <MenuItem onClick={logout}> {ICON.ON} Cerrar Sesión</MenuItem>
              </Menu>
          </Toolbar>
        </AppBar>
        <Box 
        sx={{
          overflowY: 'auto',
        }}>
          <Drawer variant="permanent" open={open} >
            <Toolbar sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', px: [1], }} variant="dense">
              <Controls.ButtonIconComponent title="Ocultar" onClick={toggleDrawer} color="inherit" icon={ICON.LEFT}/>
            </Toolbar>
            {/* <Divider /> */}
              <MenuLayout/>
          </Drawer>
        </Box>
        
        <Box
          component="main"
          sx={{
            backgroundColor: (theme) =>
              theme.palette.mode === 'light'
                ? theme.palette.grey[100]
                : theme.palette.grey[900],
            flexGrow: 1,
            height: '100vh',
            overflow: 'auto',
            width: `calc(100% - ${drawerWidth}px)`
          }}
        >
          <Toolbar />
         <Container maxWidth="xxl" sx={{ mt: 4, mb: 4}}>
              <ContainerLayout />
         </Container>
        </Box>
              <Copyright/>
      </Box>
      
    </ThemeProvider>
  );
}
