import React from 'react'
import { Route, Switch } from 'react-router-dom'
// import {ValidarBotonProvider} from './context/ValidarBotonContext';
import { CajaAdminPage } from './admin/CajaAdminPage';
import { TomaPedidoPage } from './detail/TomaPedidoPage';
// import { NuevoPedidoPage } from './detail/NuevoPedidoPage';
import { PagoProductoPage } from './detail/PagoProductoPage';
import { CierreCajaPage } from './detail/CierreCajaPage';
import { PedidosCajaDetailPage } from './detail/PedidosCajaDetailPage';
import CajaApertura from './admin/CajaApertura';


const AdministradorRoutes = () => {
    return (
        // <ValidarBotonProvider>
          <Switch>
            <Route exact path="/pos/caja/caja-admin" component={CajaApertura} />
            <Route exact path="/pos/caja/caja-apertura" component={CajaAdminPage} />
            <Route path="/pos/caja/caja-pedido" component={PedidosCajaDetailPage} />
            <Route path="/pos/caja/caja-toma-pedido/:id" component={TomaPedidoPage} />
            <Route path="/pos/caja/caja-nuevo-pedido/:id" component={TomaPedidoPage} />
            <Route path="/pos/caja/caja-pago-producto/:id" component={PagoProductoPage} />
            <Route path="/pos/caja/caja-cierre-caja" component={CierreCajaPage} />
          </Switch>
        // </ValidarBotonProvider>
    )
}

export default AdministradorRoutes;
