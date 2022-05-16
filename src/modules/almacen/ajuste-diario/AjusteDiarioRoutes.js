import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { AjusteDiarioAdminPage } from './admin/AjusteDiarioAdminPage';
import { AjusteDiarioDetailPage } from './detail/AjusteDiarioDetailPage';

const AjusteDiarioRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/ajuste-diario/ajuste-diario-admin" component={AjusteDiarioAdminPage} />
            <Route path="/almacen/ajuste-diario/ajuste-diario" component={AjusteDiarioDetailPage} />
            <Route path="/almacen/ajuste-diario/ajuste-diario/:id" component={AjusteDiarioDetailPage} />
        </Switch>
    )
}

export default AjusteDiarioRoutes;
