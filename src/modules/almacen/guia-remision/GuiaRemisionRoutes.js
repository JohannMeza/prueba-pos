import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { GuiaRemisionAdminPage } from './admin/GuiaRemisionAdminPage';
import { GuiaRemisionDetailPage } from './detail/GuiaRemisionDetailPage';

const GuiaRemisionRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/guia-remision/guia-remision-admin" component={GuiaRemisionAdminPage} />
            <Route path="/almacen/guia-remision/guia-remision" component={GuiaRemisionDetailPage} />
            <Route path="/almacen/guia-remision/guia-remision/:id" component={GuiaRemisionDetailPage} />
        </Switch>
    )
}

export default GuiaRemisionRoutes
