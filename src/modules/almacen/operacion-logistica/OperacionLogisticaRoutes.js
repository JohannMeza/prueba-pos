import React from 'react'
import { Route, Switch, useRouteMatch } from 'react-router-dom'
import { OperacionLogisticaAdminPage } from './admin/OperacionLogisticaAdminPage';
import { OperacionLogisticaDetailPage } from './detail/OperacionLogisticaDetailPage';

const OperacionLogisticaRoutes = () => {
    return (
        <Switch>
            <Route exact path={`/almacen/operacion-logistica/operacion-logistica-admin`} component={OperacionLogisticaAdminPage} />
            <Route path={`/almacen/operacion-logistica/operacion-logistica`} component={OperacionLogisticaDetailPage} />
            <Route path={`/almacen/operacion-logistica/operacion-logistica/id`} component={OperacionLogisticaDetailPage} />
        </Switch>
    )
}

export default OperacionLogisticaRoutes;
