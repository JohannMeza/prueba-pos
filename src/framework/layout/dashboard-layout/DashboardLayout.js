import * as React from 'react';
import * as locales from '@mui/material/locale';
import { Toolbar, Box, Divider, Typography, IconButton, Container, MenuItem, Menu, Link, Stack, Grid,CardMedia,ImageListItem } from '@mui/material';
import { styled, createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import { MenuLayout } from './MenuLayout';
import { SecurityUtil } from '../../../util/SecurityUtil';
import ContainerLayout from '../ContainerLayout';
import Controls from '../../components/Controls';
import { ICON } from '../../components/form/icons/Icons';
import { makeStyles } from '@material-ui/core/styles';
import moment from 'moment';


const Copyright = (props) => {

  const useStyles = makeStyles({
    img: {
      objectFit: 'cover',    
      height: '18px !important',
      width: '100%'
    },
  });

  const classes = useStyles();

  return (
    // <div style={{clear: 'both', position: 'absolute', bottom: 0, minHeight: '30px', width: '100%'}}>
    //  {/* <div style={{clear: 'both', bottom: 0, minHeight: '30px', width: '100%'}}> */}
    //     <Grid container >
    //       <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
    //         <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
    //             <Typography variant="body2" color="text.secondary">
    //               {'Copyright © '}
    //               <Link color="inherit"> Your Website </Link>{' '} {new Date().getFullYear()}
    //             </Typography>
    //         </Stack>               
    //       </Grid>
    //     </Grid>
    // </div>
    <Typography variant="body2" color="text.secondary" align="center" {...props}>
      <ImageListItem>
        <img
          className={classes.img}
          src={`${"http://test.emilia.pe:8080/icon-logo.png"}?h=10&fit=crop&auto=format`}
          loading="lazy"
          height="10px !important"
          width="auto"
        />
      </ImageListItem>
      {' Copyright © '}
      <Link color="inherit">
      {'emilia.pe'}      
      </Link>{' '}
      {new Date().getFullYear()}
      {'.'}
    </Typography>
    
  );
}

const drawerWidth = 260;

const AppBar = styled(MuiAppBar, { shouldForwardProp: (prop) => prop !== 'open' })(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: '#00011F',
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    backgroundColor: '#00011F',
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));


const FooterBar = styled(MuiAppBar, { shouldForwardProp: (prop) => prop !== 'open' })(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: '#00011F',
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    backgroundColor: '#00011F',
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
      backgroundColor: '#070942',      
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
  const [timer, setTimer] = React.useState({HORA: '',FECHA: ''});
  const [toggle, setToggle] = React.useState(true);
  const Fecha_Hora = '';


  // const opcion = localStorage.getItem('opcion_name');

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

  const useStyles = makeStyles({
    img: {
      objectFit: 'cover',    
      height: '80px !important',
      width: '100%',
      display: (!open? 'none' : 'block')
    },
  });

  const classes = useStyles();

  const toggleDrawer = () => {
    setOpen(!open);
  };

  const handleTheme = () => {
    setMode(!mode);
  }

  const logout = () => SecurityUtil.setLogout();

  const refresh = () => window.location.reload(true);

  const AUTH = JSON.parse(sessionStorage.getItem('AUTH'));
  const USER = JSON.parse(sessionStorage.getItem('AUTH_USER'));

  React.useEffect(() => {
    let counter;
    if (toggle) {
      counter = setInterval(() => setTimer({HORA: moment().format('hh:mm A'), FECHA: moment().format('DD/MM/YYYY')}), 60000);
    }
    return () => {
        clearInterval(counter);
    };
  }, [toggle]);

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        <AppBar position="absolute" open={open}>
          <Toolbar sx={{ pr: '24px', }} variant="dense">
            <IconButton edge="start" color="inherit" onClick={toggleDrawer} sx={{ marginRight: '36px', ...(open && { display: 'none' }), }}>
              {ICON.MENU}
            </IconButton>
            <Typography component="h1" variant="h6" color="inherit" noWrap sx={{ flexGrow: 1 }} >
              {/* {opcion ? opcion?.toUpperCase() : ''} */}
            </Typography>

            <Stack spacing={2} direction="row" alignItems="center" justifyContent="center">    

            <Stack spacing={0} direction="column" alignItems="center" justifyContent="center">              
              <Typography variant="body2" color="inherit">
                PSA
              </Typography>
              
              <Typography variant="body2" color="inherit">
                PV12345
              </Typography>
            </Stack>

            <Stack spacing={0} direction="column" alignItems="center" justifyContent="center">              
              <Typography variant="body2" color="inherit">
                {timer.HORA || moment().format('hh:mm A')}
              </Typography>
              
              <Typography variant="body2" color="inherit">
                {timer.FECHA || moment().format('DD/MM/YYYY')}
              </Typography>
            </Stack>


            </Stack>

            

      

            <Controls.ButtonIconComponent color="inherit" className="css-font-white" icon={ICON.PERSON}/>
            <Stack spacing={0} direction="column" alignItems="center" justifyContent="center">
              <Typography variant="body2" color="inherit" display="block">
                {USER[0].name} {USER[0].lastname1}
              </Typography>
              
              <Typography variant="body2" color="inherit" display="block">
                {AUTH.role}
              </Typography>
            </Stack>
           
          
            <Controls.ButtonIconComponent title="Usuario" onClick={handleMenuBar} className="css-font-white" icon={ICON.MORE_VERT}/>

              <Menu id="basic-menu" anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose} >
                <MenuItem onClick={refresh} > {ICON.REFRESH} Actualizar</MenuItem>
                <MenuItem onClick={logout}> {ICON.ON} Cerrar Sesión</MenuItem>
              </Menu>
          </Toolbar>
        </AppBar>

        <Box sx={{ overflowY: 'auto' }} className='css-navigate'>
          <Drawer variant="permanent" open={open} >
            <Toolbar sx={{ display: 'flex', alignItems: 'center',justifyContent:"center", px: [1], }} variant="dense" spacing={2}>
            <Stack spacing={3} direction="row" justifyContent="center" alignItems="center">
                <Typography component="h6"></Typography>
                <ImageListItem>
                  <img
                      className={classes.img}
                      src={`${"http://test.emilia.pe:8080/icon-logo.png"}?h=80&fit=crop&auto=format`}
                      loading="lazy"
                      height="80px !important"
                      width="auto"
                    />
                </ImageListItem>
                <Typography component="h6"></Typography>              
                <Controls.ButtonIconComponent className={'css-font-white'} title="Ocultar" onClick={toggleDrawer} color="inherit" icon={ICON.LEFT} />             
            </Stack>
            </Toolbar>        
            <MenuLayout/>
          </Drawer>
        </Box>
        
        <Box
          component="main"
          sx={{
            backgroundColor: (theme) => theme.palette.mode === 'light' ? theme.palette.grey[100] : theme.palette.grey[900],
            flexGrow: 1,
            height: '100vh',
            overflow: 'auto',
            width: `calc(100% - ${drawerWidth}px)`,
            pt: 9
          }}
        >
          {/* <Toolbar /> */}
          <Container maxWidth="xxl">
              <ContainerLayout />
              <Copyright sx={{ pt: 4 }} />
         </Container>
        </Box>

          <FooterBar position="fixed" sx={{ top: 'auto', bottom: 0 }} open={open}>
            Hola
          </FooterBar>



        {/* <Footer position="absolute" className={'css-footer'}>
        HOLA
        </Footer> */}



              {/* <Copyright/> */}
      </Box>
      
    </ThemeProvider>
  );
}
