import * as React from 'react';
import { ExpandLess, ExpandMore } from "@material-ui/icons";
import { NavLink as RouterLink } from 'react-router-dom';
import {List, ListItemButton, ListItemIcon, ListItemText, Stack } from '@mui/material';
import { Collapse } from '@material-ui/core';
import { LoadUtil } from '../../util/LoadUtil';
import { EnvConstants } from '../../../EnvConstants';
import Tooltip from '@mui/material/Tooltip';
import { ICON } from '../../components/form/icons/Icons';

export const MenuLayout = () => {
    
  const [ menu, setMenu ] = React.useState({});
  const [ list, setList ] = React.useState([]);

  const searchMenu = () => {
      LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
          queryId: 298,
          fnOk: (resp) => {
              console.log(resp.dataList)
              setList(resp.dataList);
          }
      });
  };

  React.useEffect(() => {
    searchMenu();
  }, []);

  const handleClick = (item) => {
      let newData = {[item] : !menu[item]};
      setMenu(newData);
  };

  const CustomRouterLink = React.forwardRef((props, ref) => (
    <div ref={ref} style={{ flexGrow: 1 }}>
      <RouterLink {...props} />
    </div>
  ));

  const handleChangeOpcion = (name) => {
    localStorage.setItem('opcion_name', name)
  };

  return (
    <>
     {(list?.length > 0) ? list.map((row,i) => (
       <Tooltip title={row.name} key={`tool-tip-${row.name}`} placement="right">
              <List component="div" disablePadding key={row.name}>
                <ListItemButton component={CustomRouterLink} to={row.url} onClick={() => handleChangeOpcion(row.name)}>
                  <ListItemIcon>
                    <i className={row.ICON} style={{color: 'white', textAlign: 'center'}}></i>
                  </ListItemIcon>
              <ListItemText primary={ row.name } style={{color: 'white'}}/>
                </ListItemButton>
              </List>
      </Tooltip>
      )) : (
        null
      )}

      <Stack spacing={0.3} direction="column" position="absolute" sx={{top: 'auto', bottom: 0 }} style={{width:'100%'}}>

        {/* <Tooltip title={'CONFIGURACION'} key={`tool-tip-configuracion`} placement="right"> */}
                <List component="div" disablePadding key={'CONFIGURACION'} style={{backgroundColor: '#070942'}}>
                  <ListItemButton component={CustomRouterLink} to={'/'} onClick={() => handleChangeOpcion('CONFIGURACION')}>
                    <ListItemIcon>
                      <i style={{color: 'white', textAlign: 'center'}}>{ICON.BUILD}</i>
                    </ListItemIcon>
                    <ListItemText primary={ 'CONFIGURACION' } style={{color: 'white'}}/>
                  </ListItemButton>
                </List>
        {/* </Tooltip> */}
        {/* <Tooltip title={'SALIR'} key={`tool-tip-salir`} placement="right"> */}
                <List component="div" disablePadding key={'SALIR'} style={{backgroundColor: '#070942'}}>
                  <ListItemButton component={CustomRouterLink} to={'/'} onClick={() => handleChangeOpcion('SALIR')}>
                    <ListItemIcon>
                      <i style={{color: 'white', textAlign: 'center'}}>{ICON.EXIT_APP}</i>
                    </ListItemIcon>
                    <ListItemText primary={ 'SALIR' } style={{color: 'white'}}/>
                  </ListItemButton>
                </List>
        {/* </Tooltip> */}
        
      </Stack>


   


    </> 
    );
  
}