import React from 'react'
import { Route, Switch, useRouteMatch } from 'react-router-dom'
import { SolicitudCompraAdminPage } from './admin/SolicitudCompraAdminPage';
import { SolicitudCompraDetailPage } from './detail/SolicitudCompraDetailPage';

const SolicitudCompraRoutes = () => {
    const { path } = useRouteMatch();
    return (
        <Switch>
             <Route exact path={`${path}/solicitud-compra-admin`} component={SolicitudCompraAdminPage} />
             <Route path={`${path}/solicitud-compra`} component={SolicitudCompraDetailPage} />
             <Route path={`${path}/solicitud-compra/id`} component={SolicitudCompraDetailPage} />
        </Switch>
    )
}

export default SolicitudCompraRoutes;
