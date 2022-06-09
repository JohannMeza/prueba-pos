import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { SalonAdminPage } from './admin/SalonAdminPage';
import { NuevoPedidoPage } from './detail/NuevoPedidoPage';


const SalonRoutes = () => {
    return (
        <Switch>
            <Route exact path="/pos/salon/salon-admin" component={SalonAdminPage} />
            <Route path="/pos/salon/nuevo-pedido" component={NuevoPedidoPage} />
        </Switch>
    )
}

export default SalonRoutes;
