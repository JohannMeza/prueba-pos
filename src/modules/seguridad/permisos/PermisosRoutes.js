import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { PermisosAdminPage } from './admin/PermisosAdminPage';
import { PermisosDetailPage } from './detail/PermisosDetailPage';

const PermisosRoutes = () => {
    return (
        <Switch>
            <Route exact path="/seguridad/permisos/permisos-admin" component={PermisosAdminPage} />
            <Route path="/seguridad/permisos/permisos" component={PermisosDetailPage} />
            <Route path="/seguridad/permisos/permisos/:id" component={PermisosDetailPage} />
        </Switch>
    )
}

export default PermisosRoutes
