import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { ProductosAdminPage } from './admin/ProductosAdminPage';
import { ProductosDetailPage } from './detail/ProductosDetailPage';
import { ProductosVentaDetailPage } from './detail/ProductosVentaDetailPage';

import VariantesDetailPage from './detail/VariantesDetailPage';

const ProductosRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/productos/productos-admin" component={ProductosAdminPage} />
            <Route path="/almacen/productos/productos" component={ProductosDetailPage} />
            <Route path="/almacen/productos/productos/:id" component={ProductosDetailPage} />
            <Route path="/almacen/productos/producto-venta" component={ProductosVentaDetailPage} />
            <Route path="/almacen/productos/producto-venta/:id" component={ProductosVentaDetailPage} />

            <Route path="/almacen/productos/variantes/:type/:id" component={VariantesDetailPage} />
            <Route path="/almacen/productos/variantes/:type/:id" component={VariantesDetailPage} />
        </Switch>
    )
}

export default ProductosRoutes
