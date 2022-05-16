import React, { lazy, Suspense } from 'react'
import {
    Switch,
    Route,
    useRouteMatch
  } from "react-router-dom"
import { SimpleBackdrop } from '../framework/loading/LoadingPage';

const AlmacenRoutes = lazy(() => import('./almacen/AlmacenRoutes'));
const SeguridadRoutes = lazy(() => import('./seguridad/SeguridadRoutes'));

export const ModulesRoutes = () => {
    const { path } = useRouteMatch();

    return (
         <Suspense fallback={<SimpleBackdrop open={true}/>}>
                <Switch>
                         
                    <Route path={`${path}almacen`} component={AlmacenRoutes}/>
                    <Route path={`${path}seguridad`} component={SeguridadRoutes}/>
                            
                </Switch>
         </Suspense>
    )
}

//https://learnwithparam.com/blog/how-to-handle-query-params-in-react-router/