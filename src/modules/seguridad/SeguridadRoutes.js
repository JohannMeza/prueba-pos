import React, { lazy } from 'react';
import { Switch, Route, useRouteMatch } from 'react-router-dom';

const PermisosRoutes = lazy(() => import('./permisos/PermisosRoutes'));

export const SeguridadRoutes = () => {
    const { path } = useRouteMatch();
    return (
        <Switch>
             <Route path={`${path}/permisos`} component={PermisosRoutes} />
        </Switch>
    )
}


export default SeguridadRoutes;