import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { SalonAdminPage } from './admin/SalonAdminPage';
import { PedidoPage } from './detail/PedidoPage';
import { ProgramarPedidoPage } from './detail/ProgramarPedidoPage';
import { PagosPedidoPage } from './detail/PagosPedidoPage';



const SalonRoutes = () => {
    return (
        <Switch>
            <Route exact path="/pos/salon/salon-admin" component={SalonAdminPage} />
            {/* <Route path="/pos/salon/pedido" component={PedidoPage} /> */}
            <Route path="/pos/salon/pedido/:id" component={PedidoPage} />
            <Route path="/pos/salon/programar-pedido/:id" component={ProgramarPedidoPage} />
            <Route path="/pos/salon/pagos-pedido/:id" component={PagosPedidoPage} />
        </Switch>
    )
}

export default SalonRoutes;
