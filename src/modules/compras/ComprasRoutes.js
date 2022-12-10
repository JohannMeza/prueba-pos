import React, { lazy } from 'react';
import { Switch, Route, useRouteMatch } from 'react-router-dom';

const SolicitudCompraRoutes = lazy(() => import('./solicitud-compra/SolicitudCompraRoutes'));
const OrdenCompraRoutes = lazy(() => import('./orden-compra/OrdenCompraRoutes'));

export const ComprasRoutes = () => {
    const { path } = useRouteMatch();
    return (
        <Switch>
            <Route path={`${path}/solicitud-compra`} component={SolicitudCompraRoutes} />
            <Route path={`${path}/orden-compra`} component={OrdenCompraRoutes} />
        </Switch>
    )
}

export default ComprasRoutes;