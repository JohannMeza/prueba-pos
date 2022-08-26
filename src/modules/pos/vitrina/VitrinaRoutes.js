import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { VitrinaAdminPage } from './admin/VitrinaAdminPage';
import { TomaPedidoPage } from './detail/TomaPedidoPage';
import { PedidoAnuladoPage } from './detail/PedidoAnuladoPage';
import { ProgramarPedidoPage } from './detail/ProgramarPedidoPage';
import { PagosPedidoPage } from './detail/PagosPedidoPage';

const VitrinaRoutes = () => {
    return (
        <Switch>
            <Route exact path="/pos/vitrina/vitrina-admin" component={VitrinaAdminPage} />
            <Route path="/pos/vitrina/vitrina-toma-pedido/:id" component={TomaPedidoPage} />
            <Route path="/pos/vitrina/vitrina-pedido-anulado/:id" component={PedidoAnuladoPage} />
            <Route path="/pos/vitrina/vitrina-programar-pedido/:id" component={ProgramarPedidoPage} />
            <Route path="/pos/vitrina/vitrina-pagos-pedido/:id" component={PagosPedidoPage} />
        </Switch>
    )
}

export default VitrinaRoutes;
