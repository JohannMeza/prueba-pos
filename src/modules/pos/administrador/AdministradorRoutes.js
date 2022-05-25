import React from 'react'
import { Route, Switch } from 'react-router-dom'
import AdministradorAdminPage from './admin/AdministradorAdminPage';


const AdministradorRoutes = () => {
    return (
        <Switch>
            <Route exact path="/pos/delivery/delivery-admin" component={AdministradorAdminPage} />
        </Switch>
    )
}

export default AdministradorRoutes;
