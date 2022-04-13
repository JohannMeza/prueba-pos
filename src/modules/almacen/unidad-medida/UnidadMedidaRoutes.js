import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { UnidadMedidaAdminPage } from './admin/UnidadMedidaAdminPage';
import { UnidadMedidaDetailPage } from './detail/UnidadMedidaDetailPage';

const UnidadMedidaRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/unidad-medida/unidad-medida-admin" component={UnidadMedidaAdminPage} />
            <Route path="/almacen/unidad-medida/unidad-medida" component={UnidadMedidaDetailPage} />
            <Route path="/almacen/unidad-medida/unidad-medida/:id" component={UnidadMedidaDetailPage} />
        </Switch>
    )
}

export default UnidadMedidaRoutes
