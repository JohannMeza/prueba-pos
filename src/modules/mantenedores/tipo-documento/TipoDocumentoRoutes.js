import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { TipoDocumentoAdminPage } from './admin/TipoDocumentoAdminPage';
import { TipoDocumentoDetailPage } from './detail/TipoDocumentoDetailPage';

const TipoDocumentoRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/tipo-documento/tipo-documento-admin" component={TipoDocumentoAdminPage} />
            <Route path="/mantenedores/tipo-documento/tipo-documento" component={TipoDocumentoDetailPage} />
            <Route path="/mantenedores/tipo-documento/tipo-documento/:id" component={TipoDocumentoDetailPage} />
        </Switch>
    )
}

export default TipoDocumentoRoutes
