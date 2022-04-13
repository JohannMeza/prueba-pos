import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { TiposCancelacionAdminPage } from './admin/TiposCancelacionAdminPage';
import { TiposCancelacionDetailPage } from './detail/TiposCancelacionDetailPage';

const TiposCancelacionRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/tipos-cancelacion/tipos-cancelacion-admin" component={TiposCancelacionAdminPage} />
            <Route path="/mantenedores/tipos-cancelacion/tipos-cancelacion" component={TiposCancelacionDetailPage} />
            <Route path="/mantenedores/tipos-cancelacion/tipos-cancelacion/:id" component={TiposCancelacionDetailPage} />
        </Switch>
    )
}

export default TiposCancelacionRoutes
