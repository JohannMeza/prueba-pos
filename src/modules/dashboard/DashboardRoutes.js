import React, {lazy} from 'react'
import {
    Switch,
    Route
  } from "react-router-dom"

const DashboardDefaultRoutes = lazy(() => import('./default/DashboardDefaultRoutes'));

const DashboardRoutes = () => {
    return (
        <Switch> 
            <Route path="/dashboard/default" component={DashboardDefaultRoutes} />
        </Switch>
    )
}
export default DashboardRoutes; 

