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
            <Route path="/pos/salon/salon-admin" component={SalonRoutes} />
            <Route path="/pos/vitrina/vitrina-admin" component={VitrinaRoutes} />
            <Route path="/pos/delivery/delivery-admin" component={AdministradorRoutes} />
        </Switch>
    )
}

export default PosRoutes; 

