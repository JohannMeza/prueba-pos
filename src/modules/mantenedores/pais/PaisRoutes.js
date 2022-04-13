import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { PaisAdminPage } from './admin/PaisAdminPage';
import { PaisDetailPage } from './detail/PaisDetailPage';

const QuerysRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/pais/pais-admin" component={PaisAdminPage} />
            <Route path="/mantenedores/pais/pais" component={PaisDetailPage} />
            <Route path="/mantenedores/pais/pais/:id" component={PaisDetailPage} />
        </Switch>
    )
}

export default QuerysRoutes
