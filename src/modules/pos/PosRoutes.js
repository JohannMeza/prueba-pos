import React, {lazy} from 'react'
import {
    Switch,
    Route
  } from "react-router-dom"


const SalonRoutes = lazy(() => import('./salon/SalonRoutes'));
const VitrinaRoutes = lazy(() => import('./vitrina/VitrinaRoutes'));
const AdministradorRoutes = lazy(() => import('./administrador/AdministradorRoutes'));
const DeliveryRoutes = lazy(() => import('./delivery/DeliveryRoutes'));
const CajaRoutes = lazy(() => import('./caja/CajaRoutes'));
const BotoneraAdminPage = lazy(() => import('./botonera/BotoneraRoutes'));

const PosRoutes = () => {
    return (
            <Switch> 
                <Route path="/pos/salon" component={SalonRoutes} />
                <Route path="/pos/vitrina" component={VitrinaRoutes} />
                <Route path="/pos/delivery" component={DeliveryRoutes} />
                <Route path="/pos/caja" component={CajaRoutes} />
                <Route path="/pos/botonera" component={BotoneraAdminPage} />
                <Route path="/pos/administrador" component={AdministradorRoutes} />
            </Switch>

    )
}

export default PosRoutes; 

