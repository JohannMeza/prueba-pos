import React from "react"
import { Route, Switch} from 'react-router-dom'
import { CanalVentaAdminPage } from './admin/CanalVentaAdminPage'

const CanalVentaRoutes = () => {
    return (
        <Switch>
            <Route exact path='/mantenedores/canal-venta/canal-venta-admin' component={CanalVentaAdminPage} />
        </Switch>
    )
}

export default CanalVentaRoutes;
