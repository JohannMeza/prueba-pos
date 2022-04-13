import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { SalidaAlmacenAdminPage } from './admin/SalidaAlmacenAdminPage';
import { SalidaAlmacenDetailPage } from './detail/SalidaAlmacenDetailPage';

const SalidaAlmacenRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/salida-almacen/salida-almacen-admin" component={SalidaAlmacenAdminPage} />
            <Route path="/almacen/salida-almacen/salida-almacen" component={SalidaAlmacenDetailPage} />
            <Route path="/almacen/salida-almacen/salida-almacen/:id" component={SalidaAlmacenDetailPage} />
        </Switch>
    )
}

export default SalidaAlmacenRoutes;
