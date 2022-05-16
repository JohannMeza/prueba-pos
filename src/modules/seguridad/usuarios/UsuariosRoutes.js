import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { UsuariosAdminPage } from './admin/UsuariosAdminPage';
import { UsuariosDetailPage } from './detail/UsuariosDetailPage';

const UsuariosRoutes = () => {
    return (
        <Switch>
            <Route exact path="/seguridad/usuarios/usuarios-admin" component={UsuariosAdminPage} />
            <Route path="/seguridad/usuarios/usuarios" component={UsuariosDetailPage} />
            <Route path="/seguridad/usuarios/usuarios/:id" component={UsuariosDetailPage} />
        </Switch>
    )
}

export default UsuariosRoutes;
