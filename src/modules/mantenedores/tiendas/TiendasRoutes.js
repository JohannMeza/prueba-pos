import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { TiendasAdminPage } from './admin/TiendasAdminPage';
import { TiendasDetailPage } from './detail/TiendasDetailPage';

const TiendasRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/tiendas/tiendas-admin" component={TiendasAdminPage} />
            <Route path="/mantenedores/tiendas/tiendas" component={TiendasDetailPage} />
            <Route path="/mantenedores/tiendas/tiendas/:id" component={TiendasDetailPage} />
        </Switch>
    )
}

export default TiendasRoutes
