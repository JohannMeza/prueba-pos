import React from 'react'
import { Route, Switch, useRouteMatch } from 'react-router-dom'
import { OrdenCompraAdminPage } from './admin/OrdenCompraAdminPage';
import { OrdenCompraDetailPage } from './detail/OrdenCompraDetailPage';

const OrdenCompraRoutes = () => {
    const { path } = useRouteMatch();
    return (
        <Switch>
             <Route exact path={`${path}/orden-compra-admin`} component={OrdenCompraAdminPage} />
             <Route path={`${path}/orden-compra`} component={OrdenCompraDetailPage} />
             <Route path={`${path}/orden-compra/id`} component={OrdenCompraDetailPage} />
        </Switch>
    )
}

export default OrdenCompraRoutes;
