import React, {lazy} from 'react'
import {
    Switch,
    Route
  } from "react-router-dom"

const FamiliaRoutes = lazy(() => import('./familia/FamiliaRoutes'));
const GrupoRoutes = lazy(() => import('./grupo/GrupoRoutes'));
const SubGrupoRoutes = lazy(() => import('./sub-grupo/SubGrupoRoutes'));
const TipoItemRoutes = lazy(() => import('./tipo-item/TipoItemRoutes'));
const ProductosRoutes = lazy(() => import('./productos/ProductosRoutes'));
const GuiaRemisionRoutes = lazy(() => import('./guia-remision/GuiaRemisionRoutes'));
const OrdenRequerimientoRoutes = lazy(() => import('./orden-requerimiento/OrdenRequerimientoRoutes'));
const OrdenProduccionRoutes = lazy(() => import('./orden-produccion/OrdenProduccionRoutes'));
const SalidaAlmacenRoutes = lazy(() => import('./salida-almacen/SalidaAlmacenRoutes'));
const PorcionamientoRoutes = lazy(() => import('./porcionamiento/PorcionamientoRoutes'));
const AreasAlmacenRoutes = lazy(()=> import('./areas-almacen/AreasAlmacenRoutes'));
const TransferenciaAreasRoutes = lazy(()=> import('./transferencia-areas/TransferenciaAreasRoutes'));
const OperacionLogisticaRoutes = lazy(()=> import('./operacion-logistica/OperacionLogisticaRoutes'));
const AjusteDiarioRoutes = lazy(()=> import('./ajuste-diario/AjusteDiarioRoutes'));
const PedidosInternoRoutes = lazy(()=> import('./pedidos-interno/PedidosInternoRoutes'));
const AjusteMensualRoutes = lazy(()=> import('./ajuste-mensual/AjusteMensualRoutes'));
const CategoriasRoutes = lazy(()=> import('./categorias/CategoriasRoutes'));
const DocumentosRoutes = lazy(() => import('./documentos/DocumentosRoutes'));
const StockProductosRoutes = lazy(()=> import('./stock-productos/StockProductosRoutes'));

const AlmacenRoutes = () => {
    return (
        <Switch> 
            <Route path="/almacen/familia" component={FamiliaRoutes} />
            <Route path="/almacen/grupo" component={GrupoRoutes} />
            <Route path="/almacen/sub-grupo" component={SubGrupoRoutes} />
            <Route path="/almacen/tipo-item" component={TipoItemRoutes} />
            <Route path="/almacen/productos" component={ProductosRoutes} />
            <Route path="/almacen/guia-remision" component={GuiaRemisionRoutes} />
            <Route path="/almacen/orden-requerimiento" component={OrdenRequerimientoRoutes} />
            <Route path="/almacen/orden-produccion" component={OrdenProduccionRoutes} />
            <Route path="/almacen/salida-almacen" component={SalidaAlmacenRoutes} />
            <Route path="/almacen/porcionamiento" component={PorcionamientoRoutes} />
            <Route path='/almacen/areas-almacen' component={AreasAlmacenRoutes} />
            <Route path='/almacen/transferencia-areas' component={TransferenciaAreasRoutes} />
            <Route path='/almacen/operacion-logistica' component={OperacionLogisticaRoutes} />
            <Route path='/almacen/ajuste-diario' component={AjusteDiarioRoutes} />
            <Route path='/almacen/pedido-interno' component={PedidosInternoRoutes} />
            <Route path='/almacen/ajuste-mensual' component={AjusteMensualRoutes} />
            <Route path='/almacen/categorias' component={CategoriasRoutes} />
            <Route path='/almacen/documentos' component={DocumentosRoutes} />
            <Route path='/almacen/stock-productos' component={StockProductosRoutes} />
        </Switch>
    )
}
export default AlmacenRoutes; 

