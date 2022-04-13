import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { MotivoEliminacionAdminPage } from './admin/MotivoEliminacionAdminPage';
import { MotivoEliminacionDetailPage } from './detail/MotivoEliminacionDetailPage';

const MotivoEliminacionRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/motivo-eliminacion/motivo-eliminacion-admin" component={MotivoEliminacionAdminPage} />
            <Route path="/mantenedores/motivo-eliminacion/motivo-eliminacion" component={MotivoEliminacionDetailPage} />
            <Route path="/mantenedores/motivo-eliminacion/motivo-eliminacion/:id" component={MotivoEliminacionDetailPage} />
        </Switch>
    )
}

export default MotivoEliminacionRoutes;
