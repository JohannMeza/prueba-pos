import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { OrdenRequerimientoAdminPage } from './admin/OrdenRequerimientoAdminPage';
import { OrdenRequerimientoDetailPage } from './detail/OrdenRequerimientoDetailPage';

const OrdenRequerimientoRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/orden-requerimiento/orden-requerimiento-admin" component={OrdenRequerimientoAdminPage} />
            <Route path="/almacen/orden-requerimiento/orden-requerimiento" component={OrdenRequerimientoDetailPage} />
            <Route path="/almacen/orden-requerimiento/orden-requerimiento/:id" component={OrdenRequerimientoDetailPage} />
        </Switch>
    )
}

export default OrdenRequerimientoRoutes;
