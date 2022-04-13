import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { GrupoEmpresarialAdminPage } from './admin/GrupoEmpresarialAdminPage';
import { GrupoEmpresarialDetailPage } from './detail/GrupoEmpresarialDetailPage';

const GrupoEmpresarialRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/grupo_empresarial/grupo_empresarial-admin" component={GrupoEmpresarialAdminPage} />
            <Route path="/mantenedores/grupo_empresarial/grupo_empresarial" component={GrupoEmpresarialDetailPage} />
            <Route path="/mantenedores/grupo_empresarial/grupo_empresarial/:id" component={GrupoEmpresarialDetailPage} />
        </Switch>
    )
}

export default GrupoEmpresarialRoutes
