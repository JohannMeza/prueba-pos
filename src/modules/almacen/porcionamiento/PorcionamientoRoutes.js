import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { PorcionamientoAdminPage } from './admin/PorcionamientoAdminPage';
import { PorcionamientoDetailPage } from './detail/PorcionamientoDetailPage';

const SalidaAlmacenRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/porcionamiento/porcionamiento-admin" component={PorcionamientoAdminPage} />
            <Route path="/almacen/porcionamiento/porcionamiento" component={PorcionamientoDetailPage} />
            <Route path="/almacen/porcionamiento/porcionamiento/:id" component={PorcionamientoDetailPage} />
        </Switch>
    )
}

export default SalidaAlmacenRoutes;
