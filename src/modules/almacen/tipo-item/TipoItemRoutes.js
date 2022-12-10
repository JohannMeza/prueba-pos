import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { TipoItemAdminPage } from './admin/TipoItemAdminPage';
import { TipoItemDetailPage } from './detail/TipoItemDetailPage';

const TipoItemRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/tipo-item/tipo-item-admin" component={TipoItemAdminPage} />
            <Route path="/almacen/tipo-item/tipo-item" component={TipoItemDetailPage} />
            <Route path="/almacen/tipo-item/tipo-item/:id" component={TipoItemDetailPage} />
        </Switch>
    )
}

export default TipoItemRoutes
