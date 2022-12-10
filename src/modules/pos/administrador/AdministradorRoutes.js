import React from 'react'
import { Route, Switch } from 'react-router-dom'
import AdministradorAdminPage from './admin/AdministradorAdminPage';
import ComprobantesPage from './admin/ComprobantesPage';
import DocumentosPage from './admin/DocumentosPage';
import EmitirNotaCreditoPage from './admin/EmitirNotaCreditoPage';
import { PagosPedidoPage } from './detail/PagosPedidoPage';
import VerNotaCreditoPage from './admin/VerNotaCreditoPage';


const AdministradorRoutes = () => {
    return (
        <Switch>
            {/* <Route exact path="/pos/delivery/delivery-admin" component={AdministradorAdminPage} /> */}
            <Route path="/pos/administrador/documentos" component={DocumentosPage} />
            <Route path="/pos/administrador/emision_nota_credito/new" component={EmitirNotaCreditoPage} />
            <Route path="/pos/administrador/emision_nota_credito/:id" component={EmitirNotaCreditoPage} />
            <Route path="/pos/administrador/pagos-pedido/:id" component={PagosPedidoPage} />
            <Route path="/pos/administrador/comprobantes" component={ComprobantesPage} />
            <Route path="/pos/administrador/ver_nota_credito/:id" component={VerNotaCreditoPage} />
        </Switch>
    )
}

export default AdministradorRoutes;
