import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { AjusteMensualAdminPage } from './admin/AjusteMensualAdminPage';
import { AjusteMensualDetailPage } from './detail/AjusteMensualDetailPage';

const AjusteMensualRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/ajuste-mensual/ajuste-mensual-admin" component={AjusteMensualAdminPage} />
            <Route path="/almacen/ajuste-mensual/ajuste-mensual" component={AjusteMensualDetailPage} />
            <Route path="/almacen/ajuste-mensual/ajuste-mensual/:id" component={AjusteMensualDetailPage} />
        </Switch>
    )
}

export default AjusteMensualRoutes;
