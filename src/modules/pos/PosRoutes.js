import React, {lazy} from 'react'
import {
    Switch,
    Route
  } from "react-router-dom"

const SalonRoutes = lazy(() => import('./salon/SalonRoutes'));
const VitrinaRoutes = lazy(() => import('./vitrina/VitrinaRoutes'));


const PosRoutes = () => {
    return (
        <Switch> 
            <Route path="/pos/salon/salon-admin" component={SalonRoutes} />
            <Route path="/pos/vitrina/vitrina-admin" component={VitrinaRoutes} />
        </Switch>
    )
}

export default PosRoutes; 

