import React from "react"
import { Route, Switch} from 'react-router-dom'
import { AreasTiendaAdminPage } from './admin/AreasTiendaAdminPage'

const AreasTiendaRoutes = () => {
    return (
        <Switch>
            <Route exact path='/mantenedores/areas-tienda/areas-tienda-admin' component={AreasTiendaAdminPage} />
        </Switch>
    )
}

export default AreasTiendaRoutes;
