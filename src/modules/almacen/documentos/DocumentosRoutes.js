import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { DocumentosAdminPage } from './admin/DocumentosAdminPage';
import { DocumentosDetailPage } from './detail/DocumentosDetailPage';

const DocumentosRoutes = () => {
    return (
        <Switch>
            <Route exact path={`/almacen/documentos/documentos-admin`} component={DocumentosAdminPage} />
            <Route path={`/almacen/documentos/documentos`} component={DocumentosDetailPage} />
            <Route path={`/almacen/documentos/documentos/id`} component={DocumentosDetailPage} />
        </Switch>
    )
}

export default DocumentosRoutes;
