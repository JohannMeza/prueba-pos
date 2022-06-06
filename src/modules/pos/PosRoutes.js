import React, {lazy} from 'react'
import {
    Switch,
    Route
  } from "react-router-dom"

const SalonRoutes = lazy(() => import('./salon/SalonRoutes'));
const VitrinaRoutes = lazy(() => import('./vitrina/VitrinaRoutes'));
const AdministradorRoutes = lazy(() => import('./administrador/AdministradorRoutes'));


const PosRoutes = () => {
    return (
        <Switch> 
            <Route path="/pos/salon" component={SalonRoutes} />
            <Route path="/pos/vitrina" component={VitrinaRoutes} />
            <Route path="/pos/delivery" component={AdministradorRoutes} />
        </Switch>
    )
}

export default PosRoutes; 

