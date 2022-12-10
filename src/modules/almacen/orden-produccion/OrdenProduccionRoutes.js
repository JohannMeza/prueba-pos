import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { OrdenProduccionAdminPage } from './admin/OrdenProduccionAdminPage';
import { OrdenProduccionDetailPage } from './detail/OrdenProduccionDetailPage';

const OrdenProduccionRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/orden-produccion/orden-produccion-admin" component={OrdenProduccionAdminPage} />
            <Route path="/almacen/orden-produccion/orden-produccion" component={OrdenProduccionDetailPage} />
            <Route path="/almacen/orden-produccion/orden-produccion/:id" component={OrdenProduccionDetailPage} />
        </Switch>
    )
}

export default OrdenProduccionRoutes;
