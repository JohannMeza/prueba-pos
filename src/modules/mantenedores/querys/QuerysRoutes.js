import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { QuerysAdminPage } from './admin/QuerysAdminPage';
import { QuerysDetailPage } from './detail/QuerysDetailPage';

const QuerysRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/querys/querys-admin" component={QuerysAdminPage} />
            <Route path="/mantenedores/querys/querys" component={QuerysDetailPage} />
            <Route path="/mantenedores/querys/querys/:id" component={QuerysDetailPage} />
        </Switch>
    )
}

export default QuerysRoutes
