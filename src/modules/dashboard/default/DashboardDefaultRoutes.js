import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { DashboardAdminPage } from './admin/DashboardAdminPage';


const DashboardDefaultRoutes = () => {
    return (
        <Switch>
            <Route exact path="/dashboard/default" component={DashboardAdminPage} />  
        </Switch>
    )
}

export default DashboardDefaultRoutes;
