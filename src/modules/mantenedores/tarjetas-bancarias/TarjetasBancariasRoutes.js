import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { TarjetasBancariasAdminPage } from './admin/TarjetasBancariasAdminPage';
import { TarjetasBancariasDetailPage } from './detail/TarjetasBancariasDetailPage';

const TarjetasBancariasRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/tarjetas-bancarias/tarjetas-bancarias-admin" component={TarjetasBancariasAdminPage} />
            <Route path="/mantenedores/tarjetas-bancarias/tarjetas-bancarias" component={TarjetasBancariasDetailPage} />
            <Route path="/mantenedores/tarjetas-bancarias/tarjetas-bancarias/:id" component={TarjetasBancariasDetailPage} />
        </Switch>
    )
}

export default TarjetasBancariasRoutes
