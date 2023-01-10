import React, {lazy, useEffect} from 'react'
import {
    Switch,
    Route
  } from "react-router-dom"
import { EnvConstants } from '../../EnvConstants';
import { LoadUtil } from '../../framework/util/LoadUtil';
import { SecurityUtil } from '../../util/SecurityUtil';

const SalonRoutes = lazy(() => import('./salon/SalonRoutes'));
const VitrinaRoutes = lazy(() => import('./vitrina/VitrinaRoutes'));
const AdministradorRoutes = lazy(() => import('./administrador/AdministradorRoutes'));
const DeliveryRoutes = lazy(() => import('./delivery/DeliveryRoutes'));
const CajaRoutes = lazy(() => import('./caja/CajaRoutes'));
const BotoneraAdminPage = lazy(() => import('./botonera/BotoneraRoutes'));

const PosRoutes = () => {
    const returnIpLocal = async () => {
        // const res = await fetch('http://182.160.24.190:4000/');
        // let ipFetch = await res.json();
        // let ipLocal = '';
        // Object.entries(ipFetch).forEach(([key, value]) => {
        //   ipLocal += value;
        // });
        // return ipLocal;
        return "192.168.0.118";
    };
    
     const validTiendaPorTiendaEstacion = async () => {
        LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
          queryId: 408,
          params: {IP: await returnIpLocal()},
        fnOk: (resp) => {  
            if (resp.error) {
                SecurityUtil.setLogout()
                return alert(resp.error)
            };
          }
        });
    }
    
    useEffect(() => {
        validTiendaPorTiendaEstacion()
    }, [])

    return (
            <Switch> 
                <Route path="/pos/salon" component={SalonRoutes} />
                <Route path="/pos/vitrina" component={VitrinaRoutes} />
                <Route path="/pos/delivery" component={DeliveryRoutes} />
                <Route path="/pos/caja" component={CajaRoutes} />
                <Route path="/pos/botonera" component={BotoneraAdminPage} />
                <Route path="/pos/administrador" component={AdministradorRoutes} />
            </Switch>

    )
}

export default PosRoutes; 

