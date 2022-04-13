import React from "react"
import { Route, Switch} from 'react-router-dom'
import { AreasAlmacenAdminPage } from './admin/AreasAlmacenAdminPage'

const AreasAlmacenRoutes = () => {
    return (
        <Switch>
            <Route exact path='/almacen/areas-almacen/areas-almacen-admin' component={AreasAlmacenAdminPage} />
        </Switch>
    )
}

export default AreasAlmacenRoutes;