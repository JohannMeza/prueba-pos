import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { SubGrupoAdminPage } from './admin/SubGrupoAdminPage';
import { SubGrupoDetailPage } from './detail/SubGrupoDetailPage';

const SubGrupoRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/sub-grupo/sub-grupo-admin" component={SubGrupoAdminPage} />
            <Route path="/almacen/sub-grupo/sub-grupo" component={SubGrupoDetailPage} />
            <Route path="/almacen/sub-grupo/sub-grupo/:id" component={SubGrupoDetailPage} />
        </Switch>
    )
}

export default SubGrupoRoutes
