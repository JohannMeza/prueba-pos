import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { CajaAdminPage } from './admin/CajaAdminPage';
import { TomaPedidoPage } from './detail/TomaPedidoPage';
// import { NuevoPedidoPage } from './detail/NuevoPedidoPage';
// import { PagoProductoPage } from './detail/PagoProductoPage';
import { CierreCajaPage } from './detail/CierreCajaPage';
import { PedidosCajaDetailPage } from './detail/PedidosCajaDetailPage';


const AdministradorRoutes = () => {
    return (
        <Switch>
            <Route exact path="/pos/caja/caja-admin" component={CajaAdminPage} />
            <Route path="/pos/caja/caja-pedido" component={PedidosCajaDetailPage} />
            <Route path="/pos/caja/caja-toma-pedido/:id" component={TomaPedidoPage} />
            <Route path="/pos/caja/caja-nuevo-pedido/:id" component={TomaPedidoPage} />
            {/* <Route path="/pos/caja/caja-pago-producto" component={PagoProductoPage} /> */}
            <Route path="/pos/caja/caja-cierre-caja" component={CierreCajaPage} />
        </Switch>
    )
}

export default AdministradorRoutes;
