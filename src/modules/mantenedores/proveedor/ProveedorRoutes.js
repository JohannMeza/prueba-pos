import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { ProveedorAdminPage } from './admin/ProveedorAdminPage';
import { ProveedorDetailPage } from './detail/ProveedorDetailPage';

const QuerysRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/proveedor/proveedor-admin" component={ProveedorAdminPage} />
            <Route path="/mantenedores/proveedor/proveedor" component={ProveedorDetailPage} />
            <Route path="/mantenedores/proveedor/proveedor/:id" component={ProveedorDetailPage} />
        </Switch>
    )
}

export default QuerysRoutes
