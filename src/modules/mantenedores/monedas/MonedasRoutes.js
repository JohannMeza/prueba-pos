import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { MonedaAdminPage } from './admin/MonedaAdminPage';
import { MonedaDetailPage } from './detail/MonedaDetailPage';

const MonedasRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/moneda/moneda-admin" component={MonedaAdminPage} />
            <Route path="/mantenedores/moneda/moneda" component={MonedaDetailPage} />
            <Route path="/mantenedores/moneda/moneda/:id" component={MonedaDetailPage} />
        </Switch>
    )
}

export default MonedasRoutes;
