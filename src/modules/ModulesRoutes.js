import React, { lazy, Suspense } from 'react'
import {
    Switch,
    Route,
    useRouteMatch
  } from "react-router-dom"
import { SimpleBackdrop } from '../framework/loading/LoadingPage';

const PosRoutes = lazy(() => import('./pos/PosRoutes'));
const DashboardRoutes = lazy(() => import('./dashboard/DashboardRoutes'));

export const ModulesRoutes = () => {
    const { path } = useRouteMatch();

    return (
         <Suspense fallback={<SimpleBackdrop open={true}/>}>
                <Switch>
                    <Route path={`${path}dashboard`} component={DashboardRoutes}/>
                    <Route path={`${path}pos`} component={PosRoutes}/>                                   
                </Switch>
         </Suspense>
    )
}

//https://learnwithparam.com/blog/how-to-handle-query-params-in-react-router/