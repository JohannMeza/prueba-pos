import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { SalonAdminPage } from './admin/SalonAdminPage';


const SalonRoutes = () => {
    return (
        <Switch>
            <Route exact path="/pos/salon/salon-admin" component={SalonAdminPage} />
        </Switch>
    )
}

export default SalonRoutes;
