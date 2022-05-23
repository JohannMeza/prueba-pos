import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { VitrinaAdminPage } from './admin/VitrinaAdminPage';


const VitrinaRoutes = () => {
    return (
        <Switch>
            <Route exact path="/pos/vitrina/vitrina-admin" component={VitrinaAdminPage} />
        </Switch>
    )
}

export default VitrinaRoutes;
