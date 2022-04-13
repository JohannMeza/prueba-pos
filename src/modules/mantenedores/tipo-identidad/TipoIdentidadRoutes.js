import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { TipoIdentidadAdminPage } from './admin/TipoIdentidadAdminPage';
import { TipoIdentidadDetailPage } from './detail/TipoIdentidadDetailPage';

const TipoIdentidadRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/tipo-identidad/tipo-identidad-admin" component={TipoIdentidadAdminPage} />
            <Route path="/mantenedores/tipo-identidad/tipo-identidad" component={TipoIdentidadDetailPage} />
            <Route path="/mantenedores/tipo-identidad/tipo-identidad/:id" component={TipoIdentidadDetailPage} />
        </Switch>
    )
}

export default TipoIdentidadRoutes;
