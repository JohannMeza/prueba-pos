import React from 'react'
import { Route, Switch } from 'react-router-dom'
import BotoneraAdminPage from './admin/BotoneraAdminPage';
// import BotoneraDetailPage from './detail/BotoneraDetailPage';


const BotoneraRoutes = () => {
    return (
      <Switch>
        <Route exact path="/pos/botonera/botonera-admin" component={BotoneraAdminPage} />
        {/* <Route path="/pos/botonera/botonera-admin" component={BotoneraDetailPage} /> */}
      </Switch>
    )
}

export default BotoneraRoutes;
