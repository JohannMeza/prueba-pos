import React, {lazy} from 'react'
import {
    Switch,
    Route
  } from "react-router-dom"

const SalonRoutes = lazy(() => import('./salon/SalonRoutes'));


const PosRoutes = () => {
    return (
        <Switch> 
            <Route path="/pos/salon/salon-admin" component={SalonRoutes} />
        </Switch>
    )
}
export default PosRoutes; 

