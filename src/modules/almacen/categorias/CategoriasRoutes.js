import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { CategoriasAdminPage } from './admin/CategoriasAdminPage';

const CategoriasRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/categorias/categorias-admin" component={CategoriasAdminPage} />
        </Switch>
    )
}

export default CategoriasRoutes
