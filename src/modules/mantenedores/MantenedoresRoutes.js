import React, {lazy} from 'react'
import {
    Switch,
    Route
  } from "react-router-dom"

const UsuariosRoutes = lazy(() => import('./usuarios/UsuariosRoutes'));
const QuerysRoutes = lazy(() => import('./querys/QuerysRoutes'));
const GrupoEmpresarialRoutes = lazy(() => import('./grupo_empresarial/GrupoEmpresarialRoutes'));
const EmpresasRoutes = lazy(() => import('./empresas/EmpresasRoutes'));
const TiendasRoutes = lazy(() => import('./tiendas/TiendasRoutes'));
const DistribucionTiendaRoutes = lazy(() => import('./distribucion_tienda/DistribucionTiendaRoutes'));
const PaisRoutes = lazy(() => import('./pais/PaisRoutes'));
const ClienteRoutes = lazy(() => import('./cliente/ClienteRoutes'));
const ProveedorRoutes = lazy(() => import('./proveedor/ProveedorRoutes'));
const MonedasRoutes = lazy(()=>import('../mantenedores/monedas/MonedasRoutes'));
const TarjetasBancariasRoutes = lazy(()=>import('../mantenedores/tarjetas-bancarias/TarjetasBancariasRoutes'));
const TiposCancelacionRoutes = lazy(()=>import('../mantenedores/tipos-cancelacion/TiposCancelacionRoutes'));
const TipoDocumentoRoutes = lazy(()=>import('../mantenedores/tipo-documento/TipoDocumentoRoutes'));
const TipoIdentidadRoutes = lazy(()=>import('../mantenedores/tipo-identidad/TipoIdentidadRoutes'));
const CortesiaRoutes = lazy(()=>import('../mantenedores/cortesia/CortesiaRoutes'));
const MotivoEliminacionRoutes = lazy(()=>import('../mantenedores/motivo-eliminacion/MotivoEliminacionRoutes'));
const CanalVentaRoutes = lazy(()=> import('./canal-venta/CanalVentaRoutes'));
const AreasTiendaRoutes = lazy(()=> import('./areas-tienda/AreasTiendaRoutes'));

const MantenedoresRoutes = () => {
    return (
        <Switch>
            <Route path="/mantenedores/usuarios" component={UsuariosRoutes} />
            <Route path="/mantenedores/querys" component={QuerysRoutes} />
            <Route path="/mantenedores/grupo_empresarial" component={GrupoEmpresarialRoutes} />
            <Route path="/mantenedores/empresas" component={EmpresasRoutes} />
            <Route path="/mantenedores/tiendas" component={TiendasRoutes} />
            <Route path="/mantenedores/distribucion_tienda" component={DistribucionTiendaRoutes} />
            <Route path="/mantenedores/pais" component={PaisRoutes} />
            <Route path="/mantenedores/cliente" component={ClienteRoutes} />
            <Route path="/mantenedores/proveedor" component={ProveedorRoutes} />
            <Route path="/mantenedores/moneda" component={MonedasRoutes} />
            <Route path="/mantenedores/tarjetas-bancarias" component={TarjetasBancariasRoutes} />
            <Route path="/mantenedores/tipos-cancelacion" component={TiposCancelacionRoutes} />
            <Route path="/mantenedores/tipo-documento" component={TipoDocumentoRoutes} />
            <Route path="/mantenedores/tipo-identidad" component={TipoIdentidadRoutes} />
            <Route path="/mantenedores/cortesia" component={CortesiaRoutes} />
            <Route path="/mantenedores/motivo-eliminacion" component={MotivoEliminacionRoutes} />
            <Route path='/mantenedores/canal-venta' component={CanalVentaRoutes} />
            <Route path='/mantenedores/areas-tienda' component={AreasTiendaRoutes} />
        </Switch>
    )
}
export default MantenedoresRoutes; 

