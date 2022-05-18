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

    const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
    ({ theme, open }) => ({
        '& .MuiDrawer-paper': {
        position: 'relative',
        whiteSpace: 'nowrap',
        backgroundColor: '#00011f',      
        width: drawerWidth,
        // overflowY: 'scroll',
        overflow: 'auto',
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


const HeaderLayout = ({open, setOpen, title}) => {    
    const [ mode, setMode ] = React.useState(true);
    const [ anchorEl, setAnchorEl ] = React.useState(null);
    const [timer, setTimer] = React.useState({HORA: '',FECHA: ''});
    const [toggle, setToggle] = React.useState(true);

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
        <AppBar position="absolute" open={open}>             
        <Toolbar sx={{ pr: '24px', }} variant="dense">
            
            <IconButton edge="start" color="inherit" onClick={toggleDrawer} sx={{ marginRight: '36px', ...(open && { display: 'none' }), }}>
            {ICON.MENU}
            </IconButton>
            <Stack spacing={2} direction="row">
                <Typography variant="body2" color="inherit" display="block">
                    {title}
                </Typography>
            </Stack>
            <Typography component="h1" variant="h6" color="inherit" noWrap sx={{ flexGrow: 1 }} >
        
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
    );

};

export default HeaderLayout;
