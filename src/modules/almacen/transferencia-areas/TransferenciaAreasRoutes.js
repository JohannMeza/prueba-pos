import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { TransferenciaAreasAdminPage } from './admin/TransferenciaAreasAdminPage';
import { TransferenciaAreasDetailPage } from './detail/TransferenciaAreasDetailPage';

const TransferenciaAreasRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/transferencia-areas/transferencia-areas-admin" component={TransferenciaAreasAdminPage} />
            <Route path="/almacen/transferencia-areas/transferencia-areas" component={TransferenciaAreasDetailPage} />
            <Route path="/almacen/transferencia-areas/transferencia-areas/:id" component={TransferenciaAreasDetailPage} />
        </Switch>
    )
}

export default TransferenciaAreasRoutes;
