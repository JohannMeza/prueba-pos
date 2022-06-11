import React, {lazy} from 'react'
import {
    Switch,
    Route
  } from "react-router-dom"

const SalonRoutes = lazy(() => import('./salon/SalonRoutes'));
const VitrinaRoutes = lazy(() => import('./vitrina/VitrinaRoutes'));
const AdministradorRoutes = lazy(() => import('./administrador/AdministradorRoutes'));
const DeliveryAdminPage = lazy(() => import('./delivery/DeliveryRoutes'));
const BotoneraAdminPage = lazy(() => import('./botonera/BotoneraRoutes'));

const PosRoutes = () => {
    return (
        <Switch> 
            <Route path="/pos/salon" component={SalonRoutes} />
            <Route path="/pos/vitrina" component={VitrinaRoutes} />
            <Route path="/pos/delivery" component={DeliveryAdminPage} />
            <Route path="/pos/botonera" component={BotoneraAdminPage} />
        </Switch>
    )
}

export default PosRoutes; 

