import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { DistribucionTiendaAdminPage } from './admin/DistribucionTiendaAdminPage';
import { DistribucionTiendaDetailPage } from './detail/DistribucionTiendaDetailPage';

const QuerysRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/distribucion_tienda/distribucion_tienda-admin" component={DistribucionTiendaAdminPage} />
            <Route path="/mantenedores/distribucion_tienda/distribucion_tienda" component={DistribucionTiendaDetailPage} />
            <Route path="/mantenedores/distribucion_tienda/distribucion_tienda/:id" component={DistribucionTiendaDetailPage} />
        </Switch>
    )
}

export default QuerysRoutes
