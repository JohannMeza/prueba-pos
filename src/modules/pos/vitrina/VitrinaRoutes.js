import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { VitrinaAdminPage } from './admin/VitrinaAdminPage';
import { TomaPedidoPage } from './detail/TomaPedidoPage';
import { AjusteDiarioDetailPage } from './detail/AjusteDiarioDetailPage';

const VitrinaRoutes = () => {
    return (
        <Switch>
            <Route exact path="/pos/vitrina/vitrina-admin" component={VitrinaAdminPage} />
            <Route path="/pos/vitrina/vitrina-toma-pedido" component={TomaPedidoPage} />
            <Route path="/pos/vitrina/vitrina" component={AjusteDiarioDetailPage} />
        </Switch>
    )
}

export default VitrinaRoutes;
