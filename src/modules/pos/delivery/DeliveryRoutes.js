import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { DeliveryAdminPage } from './admin/DeliveryAdminPage';


const SalonRoutes = () => {
    return (
        <Switch>
            <Route exact path="/pos/delivery/delivery-admin" component={DeliveryAdminPage} />
        </Switch>
    )
}

export default SalonRoutes;
