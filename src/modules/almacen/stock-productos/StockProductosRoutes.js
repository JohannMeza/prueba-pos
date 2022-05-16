import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { StockProductosAdminPage } from './admin/StockProductosAdminPage';
import { StockProductosDetailPage } from './detail/StockProductosDetailPage';

const StockProductosRoutes = () => {
    return (
        <Switch>
            <Route exact path="/almacen/stock-productos/stock-productos-admin" component={StockProductosAdminPage} />
            <Route path="/almacen/stock-productos/stock-productos" component={StockProductosDetailPage} />
            <Route path="/almacen/stock-productos/stock-productos/:id" component={StockProductosDetailPage} />
        </Switch>
    )
}

export default StockProductosRoutes;
