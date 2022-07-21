import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { DeliveryAdminPage } from './admin/DeliveryAdminPage';
import { TomaPedidoPage } from './detail/TomaPedidoPage';
import { ProgramarPedidoPage } from './detail/ProgramarPedidoPage';
import { PagosPedidoPage } from './detail/PagosPedidoPage';
import { PedidoAnuladoPage } from './detail/PedidoAnuladoPage';

const SalonRoutes = () => {
    return (
        <Switch>
            <Route exact path="/pos/delivery/delivery-admin" component={DeliveryAdminPage} />
            <Route path="/pos/delivery/delivery-toma-pedido/:id" component={TomaPedidoPage} />
            <Route path="/pos/delivery/delivery-pedido-anulado/:id" component={PedidoAnuladoPage} />
            <Route path="/pos/delivery/delivery-programar-pedido/:id" component={ProgramarPedidoPage} />
            <Route path="/pos/delivery/delivery-pagos-pedido/:id" component={PagosPedidoPage} />
        </Switch>
    )
}

export default SalonRoutes;
