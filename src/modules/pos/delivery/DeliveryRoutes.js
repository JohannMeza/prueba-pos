import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { DeliveryApertura } from './admin/DeliveryApertura';
import { DeliveryAdminPage } from './admin/DeliveryAdminPage';
import { TomaPedidoPage } from './detail/TomaPedidoPage';
import { ProgramarPedidoPage } from './detail/ProgramarPedidoPage';
import { PagosPedidoPage } from './detail/PagosPedidoPage';
import { PedidoAnuladoPage } from './detail/PedidoAnuladoPage';
import { PedidosDeliveryDetailPage } from './detail/PedidosDeliveryDetailPage';
import { CierreDeliveryPage } from './detail/CierreDeliveryPage';

const SalonRoutes = () => {
    return (
        <Switch>
            <Route exact path="/pos/delivery/delivery-admin" component={DeliveryApertura} />
            <Route exact path="/pos/delivery/delivery-apertura" component={DeliveryAdminPage} />
            <Route exact path="/pos/delivery/delivery-pedido" component={PedidosDeliveryDetailPage} />
            <Route path="/pos/delivery/delivery-toma-pedido/:id" component={TomaPedidoPage} />
            <Route path="/pos/delivery/delivery-pedido-anulado/:id" component={PedidoAnuladoPage} />
            <Route path="/pos/delivery/delivery-programar-pedido/:id" component={ProgramarPedidoPage} />
            <Route path="/pos/delivery/delivery-pagos-pedido/:id" component={PagosPedidoPage} />
            <Route path="/pos/delivery/delivery-cierre-caja" component={CierreDeliveryPage} />
        </Switch>
    )
}

export default SalonRoutes;
