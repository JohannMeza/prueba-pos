import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { EmpresasAdminPage } from './admin/EmpresasAdminPage';
import { EmpresasDetailPage } from './detail/EmpresasDetailPage';

const QuerysRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/empresas/empresas-admin" component={EmpresasAdminPage} />
            <Route path="/mantenedores/empresas/empresas" component={EmpresasDetailPage} />
            <Route path="/mantenedores/empresas/empresas/:id" component={EmpresasDetailPage} />
        </Switch>
    )
}

export default QuerysRoutes
