import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { CortesiaAdminPage } from './admin/CortesiaAdminPage';
import { CortesiaDetailPage } from './detail/CortesiaDetailPage';

const CortesiaRoutes = () => {
    return (
        <Switch>
            <Route exact path="/mantenedores/cortesia/cortesia-admin" component={CortesiaAdminPage} />
            <Route path="/mantenedores/cortesia/cortesia" component={CortesiaDetailPage} />
            <Route path="/mantenedores/cortesia/cortesia/:id" component={CortesiaDetailPage} />
        </Switch>
    )
}

export default CortesiaRoutes;
