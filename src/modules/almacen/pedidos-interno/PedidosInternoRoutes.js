import React from 'react'
import { Route, Switch, useRouteMatch } from 'react-router-dom'
import { PedidosInternoAdminPage } from './admin/PedidosInternoAdminPage';
import { PedidosInternoDetailPage } from './detail/PedidosInternoDetailPage';

const PedidosInternoRoutes = () => {
    return (
        <Switch>
            <Route exact path={`/almacen/pedido-interno/pedido-interno-admin`} component={PedidosInternoAdminPage} />
            <Route path={`/almacen/pedido-interno/pedido-interno`} component={PedidosInternoDetailPage} />
            <Route path={`/almacen/pedido-interno/pedido-interno/id`} component={PedidosInternoDetailPage} />
        </Switch>
    )
}

export default PedidosInternoRoutes;
