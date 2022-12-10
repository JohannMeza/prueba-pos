import React, { lazy } from 'react';
import { Switch, Route, useRouteMatch } from 'react-router-dom';

const PermisosRoutes = lazy(() => import('./permisos/PermisosRoutes'));
const UsuariosRoutes = lazy(() => import('./usuarios/UsuariosRoutes'));

export const SeguridadRoutes = () => {
    const { path } = useRouteMatch();
    return (
        <Switch>
             <Route path={`${path}/permisos`} component={PermisosRoutes} />
             <Route path={`${path}/usuarios`} component={UsuariosRoutes} />             
        </Switch>
    )
}


export default SeguridadRoutes;