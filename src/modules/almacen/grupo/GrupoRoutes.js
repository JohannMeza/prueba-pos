import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { GrupoAdminPage } from './admin/GrupoAdminPage';
import { GrupoDetailPage } from './detail/GrupoDetailPage';

const GrupoRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/grupo/grupo-admin" component={GrupoAdminPage} />
            <Route path="/almacen/grupo/grupo" component={GrupoDetailPage} />
            <Route path="/almacen/grupo/grupo/:id" component={GrupoDetailPage} />
        </Switch>
    )
}

export default GrupoRoutes
