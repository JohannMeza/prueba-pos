import React from 'react'
import { Route, Switch } from 'react-router-dom'
import BotoneraProductAdminPage from './admin/BotoneraProductAdminPage';
import BotoneraModifyAdminPage from './admin/BotoneraModifyAdminPage';
// import BotoneraDetailPage from './detail/BotoneraDetailPage';


const BotoneraRoutes = () => {
    return (
      <Switch>
        <Route exact path="/pos/botonera/botonera-admin" component={BotoneraProductAdminPage} />
        <Route exact path="/pos/botonera/botonera-admin/modify" component={BotoneraModifyAdminPage} />
      </Switch>
    )
}

export default BotoneraRoutes;
