import * as React from 'react';
import { ExpandLess, ExpandMore } from "@material-ui/icons";
import { NavLink as RouterLink } from 'react-router-dom';
import {List, ListItemButton, ListItemIcon, ListItemText, Box } from '@mui/material';
import { Collapse } from '@material-ui/core';
import { LoadUtil } from '../../util/LoadUtil';
import { EnvConstants } from '../../../EnvConstants';
import Tooltip from '@mui/material/Tooltip';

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
      )};
    
    </> 
   
    
    );

    
    // return list?.map(() => {        
    //       <Tooltip title={list.name} key={`tool-tip-${list.name}`} placement="right">
    //       <List component="div" disablePadding key={list.name}>
    //         <ListItemButton component={CustomRouterLink} to={list.url} onClick={() => handleChangeOpcion(list.name)}>
    //           <ListItemIcon>
    //             <i className={list.ICON} style={{color: '#070942', textAlign: 'center'}}></i>
    //           </ListItemIcon>
    //           <ListItemText primary={ list.name } />
    //         </ListItemButton>
    //       </List>
    //     </Tooltip>
    // })
  
}