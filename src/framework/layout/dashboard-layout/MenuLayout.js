import * as React from 'react';
import Tooltip from '@mui/material/Tooltip';
import MuiDrawer from '@mui/material/Drawer';
import Controls from '../../components/Controls';
import { NavLink as RouterLink } from 'react-router-dom';
import { Toolbar, Box, Typography, Stack,ImageListItem,List, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { LoadUtil } from '../../util/LoadUtil';
import { EnvConstants } from '../../../EnvConstants';
import { ICON } from '../../components/form/icons/Icons';
import { SecurityUtil } from '../../../util/SecurityUtil';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@material-ui/core/styles';
import logoPSA from '../../../assets/img/logo_psa_sin_fondo.png'
import styledComponent from 'styled-components';
import useAdminContext from '../../../hooks/useAdminContext';

const MenuLayout = ({open, setOpen}) => {    
  const [ menu, setMenu ] = React.useState({});  
  const { setDataLocalContext, closeOptionsAdmin } = useAdminContext();
  const drawerWidth = 260;

  const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
    ({ theme, open }) => ({
      '& .MuiDrawer-paper': {
        position: 'relative',
        whiteSpace: 'nowrap',
        backgroundColor: 'var(--var-secundario-2)',      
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
          width: '0px',
          [theme.breakpoints.up('sm')]: {
            width: '0px',
          },
        }),
      },
    }),
  );

  const searchMenu = () => {
      LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
          queryId: 298,
          fnOk: (resp) => {          
            setMenu(resp.dataList);
          }
      });
  };

  React.useEffect(() => {
    searchMenu();
  }, []);


  const CustomRouterLink = React.forwardRef((props, ref) => (
    <div ref={ref} style={{ flexGrow: 1 }}>
      <RouterLink {...props} />
    </div>
  ));

  const handleChangeOpcion = (name) => {
    setDataLocalContext(null)
    closeOptionsAdmin()
    localStorage.setItem('opcion_name', name)
  };

    const logout = () => SecurityUtil.setLogout();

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

  return (
    <>
      <Box sx={{ overflowY: 'auto' }} className='css-navigate'>
          <Drawer variant="permanent" open={open} >
            <Toolbar sx={{ display: 'flex', alignItems: 'center',justifyContent:"center", px: [1], }} variant="dense" spacing={2}>
              <Stack spacing={3} direction="row" justifyContent="center" alignItems="center">
                  <Typography component="h6"></Typography>
                  <ImageListItem>
                    <img
                        className={classes.img}
                        src={logoPSA}
                        loading="lazy"
                        height="80px !important"
                        width="auto"
                        alt='logo'
                      />
                  </ImageListItem>
                  <Typography component="h6"></Typography>              
                  <Controls.ButtonIconComponent className={'css-font-white'} title="Ocultar" onClick={toggleDrawer} color="inherit" icon={ICON.LEFT} />             
              </Stack>
            </Toolbar>        
          
            {(menu?.length > 0) ? menu.map((row,i) => (
              <Tooltip title={row.name} key={`tool-tip-${row.name}`} placement="right">
                      <LinkMenuComponent key={row.name}>
                        <ListItemButton component={CustomRouterLink} to={row.url} onClick={() => handleChangeOpcion(row.name)}>
                          <ListItemIcon>
                            <i className={row.ICON} style={{color: 'var(--var-principal-morado)', textAlign: 'center'}}></i>
                          </ListItemIcon>
                      <ListItemText primary={ row.name } style={{color: 'var(--var-principal-morado)'}}/>
                        </ListItemButton>
                      </LinkMenuComponent>
              </Tooltip>
              )) : (
                null
            )}

            <Stack spacing={0.3} direction="column" position="absolute" sx={{top: 'auto', bottom: 0 }} style={{width:'100%'}}>
            
              <List component="div" disablePadding key={'CONFIGURACION'} style={{backgroundColor: 'var(--var-principal-morado)'}}>
                <ListItemButton component={CustomRouterLink} to={'/'} onClick={() => handleChangeOpcion('CONFIGURACION')}>
                  <ListItemIcon>
                    <i style={{color: 'white', textAlign: 'center'}}>{ICON.BUILD}</i>
                  </ListItemIcon>
                  <ListItemText primary={ 'CONFIGURACION' } style={{color: 'white'}}/>
                </ListItemButton>
              </List>
                      
              <List component="div" disablePadding key={'SALIR'} style={{backgroundColor: 'var(--var-principal-morado)'}}>
                <ListItemButton component={CustomRouterLink} to={'/'} onClick={logout}>
                  <ListItemIcon>
                    <i style={{color: 'white', textAlign: 'center'}}>{ICON.EXIT_APP}</i>
                  </ListItemIcon>
                  <ListItemText primary={ 'SALIR' } style={{color: 'white'}}/>
                </ListItemButton>
              </List>

            </Stack>
          </Drawer>
        </Box>
    </> 
    );
  
}

const LinkMenuComponent = styledComponent.div`
  &:hover {
    background: var(--var-gradient-gris-100);
  }
`

export default MenuLayout;