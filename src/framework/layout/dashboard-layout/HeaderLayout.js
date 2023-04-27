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
import { MessageUtil } from '../../../util/MessageUtil';
import { LoadUtil } from '../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../EnvConstants';


    const drawerWidth = 260;

    const AppBar = styled(MuiAppBar, { shouldForwardProp: (prop) => prop !== 'open' })(({ theme, open }) => ({
    zIndex: theme.zIndex.drawer + 1,
    backgroundColor: 'var(--var-principal-lila)',
    transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        backgroundColor: 'var(--var-principal-lila)',
        transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
        }),
    }),
    }));


const HeaderLayout = ({open, setOpen, title, headerBar}) => {    
    const [ mode, setMode ] = React.useState(true);
    const [ anchorEl, setAnchorEl ] = React.useState(null);
    const [timer, setTimer] = React.useState({HORA: '',FECHA: ''});
    const [toggle, setToggle] = React.useState(true);
    const [dataEstacion, setDataEstacion] = React.useState({});
    const [dataUsuario, setDataUsuario] = React.useState({});

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleMenuBar = (event) => {
        setAnchorEl(event.currentTarget);
    };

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

    const logout = () => {
        // const estacion = window.localStorage.getItem('Estacion') ? JSON.parse(window.localStorage.getItem('Estacion')) : {FLG_ESTADO_TURNO: false}

        // if (estacion?.FLG_ESTADO_TURNO) return MessageUtil('warning', 'Debes cerrar la caja antes!', '');
        const estacion = JSON.parse(localStorage.getItem('Estacion')) || { FLG_ESTADO_TURNO: false } ;
        localStorage.removeItem("Estacion");
        localStorage.setItem("Estacion", JSON.stringify({ ...estacion, FLG_ESTADO_TURNO: false }));
        SecurityUtil.setLogout();
    }

    const refresh = () => window.location.reload(true);

    const AUTH = JSON.parse(sessionStorage.getItem('AUTH'));
    const USER = JSON.parse(sessionStorage.getItem('AUTH_USER'));

    const searchPerfilUsuario = () => {
        LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
          // queryId: 329, //8095
          queryId: 392, //8090
          params: {},
          fnOk: ({dataObject}) => {
            setDataUsuario({...dataUsuario,  NOMBRE_PERFIL: dataObject?.NOMBRE_PERFIL, NOMBRE_USUARIO: dataObject?.NOMBRE_USUARIO});
          }
        });
    };

    React.useEffect(() => {
        let counter;
        if (toggle) {
        counter = setInterval(() => setTimer({HORA: moment().format('hh:mm A'), FECHA: moment().format('DD/MM/YYYY')}), 60000);
        }
        return () => {
            clearInterval(counter);
        };
    }, [toggle]);

    React.useEffect(() => {
        searchPerfilUsuario()
        let estacion = JSON.parse(window.localStorage.getItem('Estacion'));
        setDataEstacion({...dataEstacion,  NOMBRE_ESTACION: estacion?.NOMBRE_ESTACION, NOMBRE_TIENDA: estacion?.NOMBRE_TIENDA});
    }, []);

    return (
        <AppBar position="absolute" open={open}>             
            <Toolbar sx={{ pr: '24px', }} variant="dense">
                
                <IconButton edge="start" color="inherit" onClick={toggleDrawer} sx={{ marginRight: '36px', ...(open && { display: 'none' }), }}>
                {ICON.MENU}
                </IconButton>
                {/* <IconButton edge="start" color="inherit" onClick={toggleDrawer} sx={{ marginRight: '36px', ...(open && { display: 'none' }), }}>
                    {ICON.BACK}
                </IconButton> */}
                {headerBar}
                <Stack spacing={2} direction="row">
                    <Typography variant="body2" color="inherit" display="block">
                        {title}
                    </Typography>
                </Stack>
                <Typography component="h1" variant="h6" color="inherit" noWrap sx={{ flexGrow: 1 }} >
            
                </Typography>

                <Stack spacing={2} direction="row" alignItems="center" justifyContent="center" style={{ marginRight: '25px' }}>    

                    <Stack spacing={0} direction="column" alignItems="center" justifyContent="center">              
                        <Typography variant="body2" color="inherit">
                        {/* PSA */}
                        {dataEstacion?.NOMBRE_TIENDA}
                        </Typography>
                        
                        <Typography variant="body2" color="inherit">
                        {/* PV12345 */}
                        {dataEstacion?.NOMBRE_ESTACION}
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
                    <Typography variant="body2" color="inherit">
                    {dataUsuario?.NOMBRE_USUARIO}
                    </Typography>
                    
                    <Typography variant="body2" color="inherit">
                    {dataUsuario?.NOMBRE_PERFIL}
                    </Typography>
                </Stack>
                {/* <Stack spacing={0} direction="column" alignItems="center" justifyContent="center">
                <Typography variant="body2" color="inherit" display="block">
                    {USER[0].name} {USER[0].lastname1}
                </Typography>
                
                <Typography variant="body2" color="inherit" display="block">
                    {AUTH.role}
                </Typography>
                </Stack> */}
                        
                <Controls.ButtonIconComponent title="Usuario" onClick={handleMenuBar} className="css-font-white" icon={ICON.MORE_VERT}/>

                <Menu id="basic-menu" anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose} >
                    <MenuItem onClick={refresh} > {ICON.REFRESH} Actualizar</MenuItem>
                    <MenuItem onClick={logout}> {ICON.ON} Cerrar Sesión</MenuItem>
                </Menu>
            </Toolbar>
        </AppBar>    
    );

};

export default HeaderLayout;
