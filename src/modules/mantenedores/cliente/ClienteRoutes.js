import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { ClienteAdminPage } from './admin/ClienteAdminPage';
import { ClienteDetailPage } from './detail/ClienteDetailPage';

const QuerysRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/cliente/cliente-admin" component={ClienteAdminPage} />
            <Route path="/mantenedores/cliente/cliente" component={ClienteDetailPage} />
            <Route path="/mantenedores/cliente/cliente/:id" component={ClienteDetailPage} />
        </Switch>
    )
}

export default QuerysRoutes
