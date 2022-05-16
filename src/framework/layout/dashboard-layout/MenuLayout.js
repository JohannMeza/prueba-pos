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
        queryId: 159,
        fnOk: (resp) => {
            setList(resp.dataList);
        }
    });
}

  React.useEffect(() => {
    searchMenu();
  }, []);

  let menuParents = [];
  let menuResult = [];
  if (list.length > 0) {
      menuParents = list.filter((menu, index) => menu.TIPO_OPCION === 1);
      menuParents.forEach(element => {
          let tempChildren = list.filter((child, idx) => child.ID_OPCION_PADRE === element.ID_OPCION);
          tempChildren.sort((a, b) => a.ORDEN - b.ORDEN);
          if (tempChildren.length > 0) {
              element['children'] = tempChildren;
          }
      });
      const menuResult = menuParents.filter(e => (!e.ID_OPCION_PADRE || e.ID_OPCION_PADRE == 0) && e.fields?.length > 0);
      menuResult.sort((a, b) => a.ORDEN - b.ORDEN);
  }

  const handleClick = (item) => {
      let newData = {[item] : !menu[item]};
      setMenu(newData);
  }

  const CustomRouterLink = React.forwardRef((props, ref) => (
    <div ref={ref} style={{ flexGrow: 1 }}>
      <RouterLink {...props} />
    </div>
  ));


  const handleChangeOpcion = (name) => {
    localStorage.setItem('opcion_name', name)
  }

    
  const handleMenu = ( children, level=0 ) => {
    return children?.map(({children, name, url, ICON, links}) => {
        if ( !children ) {
              return (
                <Tooltip title={name} key={`tool-tip-${name}`} placement="right">
                  <List component="div" disablePadding key={name}>
                    <ListItemButton component={CustomRouterLink} to={url} onClick={() => handleChangeOpcion(name)}>
                      <ListItemIcon>
                        <i className={ICON} style={{color: 'white', textAlign: 'center'}}></i>
                      </ListItemIcon>
                      <ListItemText primary={ name } style={{color: 'white'}}/>
                    </ListItemButton>
                  </List>
                </Tooltip>
                
              )
        }
        return (
          
            <List component="div" disablePadding key={ name }>
              <Tooltip title={name} key={`tool-tip-${name}`} placement="right">
                <ListItemButton onClick={() => handleClick(name)}>
                  <ListItemIcon>
                    <i className={ICON} style={{color: 'white', textAlign: 'center'}}></i>
                  </ListItemIcon>
                  <ListItemText primary={name} style={{color: 'white'}}/>
                    {(menu[ name ]) ? <ExpandLess /> : <ExpandMore />}
                </ListItemButton>
              </Tooltip>
              <Collapse in={ (menu[ name ]) ? true : false} timeout="auto" unmountOnExit>
                { handleMenu( children, 1) }
              </Collapse>
            </List>
        )
    })
  }

  return handleMenu(menuParents);
}