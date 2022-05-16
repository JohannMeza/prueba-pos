import React, { lazy, Suspense } from 'react'
import {
    Switch,
    Route,
    useRouteMatch
  } from "react-router-dom"
import { SimpleBackdrop } from '../framework/loading/LoadingPage';

const MantenedoresRoutes = lazy(() => import('./mantenedores/MantenedoresRoutes'));
const AlmacenRoutes = lazy(() => import('./almacen/AlmacenRoutes'));
const SeguridadRoutes = lazy(() => import('./seguridad/SeguridadRoutes'));
const ComprasRoutes = lazy(() => import('./compras/ComprasRoutes'));

export const ModulesRoutes = () => {
    const { path } = useRouteMatch();

    return (
         <Suspense fallback={<SimpleBackdrop open={true}/>}>
                <Switch>
                    
                    <Route path={`${path}mantenedores`} component={MantenedoresRoutes}/>
                    <Route path={`${path}almacen`} component={AlmacenRoutes}/>
                    <Route path={`${path}seguridad`} component={SeguridadRoutes}/>
                    <Route path={`${path}compras`} component={ComprasRoutes}/>
                
                </Switch>
         </Suspense>
    )
}

//https://learnwithparam.com/blog/how-to-handle-query-params-in-react-router/