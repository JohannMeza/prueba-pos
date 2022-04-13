import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { FamiliaAdminPage } from './admin/FamiliaAdminPage';
import { FamiliaDetailPage } from './detail/FamiliaDetailPage';

const FamiliaRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/familia/familia-admin" component={FamiliaAdminPage} />
            <Route path="/almacen/familia/familia" component={FamiliaDetailPage} />
            <Route path="/almacen/familia/familia/:id" component={FamiliaDetailPage} />
        </Switch>
    )
}

export default FamiliaRoutes
