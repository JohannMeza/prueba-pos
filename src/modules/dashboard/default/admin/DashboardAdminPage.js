import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory  } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid} from '@mui/material';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import {DateUtil} from '../../../../util/DateUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';

export const DashboardAdminPage = memo(() => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const { setLoader } = useContext(Context);
    const [ form, handleInputChange, reset,setData ] = useForm({ID_TIENDA:0, DESDE: DateUtil.getFirstDate, HASTA: DateUtil.getDateFormat(0), ID_TIENDA_AREA_ALMACEN: 0, ID_ESTADO: 1});
    const [ estados, setEstados] = useState([]);
    const [ list, setList ] = useState([]);


    // const obtenerIp = async () => {
    //     const res = await fetch('http://localhost:4000/');
    //     let ipFetch = await res.json();
    //     let ipLocal = '';
    //     // let ipLocal = ipFetch["Wi-Fi"][0];
    //     Object.entries(ipFetch).forEach(([key, value]) => {
    //       ipLocal += value;
    //     });
    //     console.log(ipLocal);
    //     searchEstacion(ipLocal);
    //   };
      
    //   const searchEstacion = (IP) => {
    //     LoadUtil.loadByQueryId({
    //       url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
    //       queryId: 388,
    //       params: {IP},
    //       fnOk: (resp) => {     
    //         console.log(resp);      
    //         // setEstacion(resp.dataList[0]);
    //         let estacionPorIP = resp?.dataList[0];   
    //         window.localStorage.setItem('Estacion', JSON.stringify(estacionPorIP));
    //         window.localStorage.setItem("aperturaCaja", JSON.stringify(false));
    //       }
    //     });
    //   };
      
    //     useEffect(() => {
    //       obtenerIp();
    //     }, []);


    // const loadTiendas = () => {
    //     LoadUtil.loadByQueryId({
    //         url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
    //         queryId: 22,
    //         fnOk: (resp) => {
    //             setTiendas(resp.dataList);
    //             if(resp?.dataList?.length == 1){
    //                 setData({...form, ID_TIENDA: resp.dataList[0].value});
    //             }
    //         }
    //     });  
    // };
    

    // useEffect(() => {           
    //     loadTiendas();
    //     loadEstados();
    //     searchAjusteDiario(pagination.rowsPerPage, pagination.page);
    // }, []);


    return (
                
   
        <Grid container spacing={2} >
            <Grid item xs={12}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                <React.Fragment>
                    {/* <Title>Documentos</Title>      
                    <Box >
                        <Title>Filtros de Búsqueda</Title>                                                  */}
                        {/* <Grid container spacing={2}>                            
                        </Grid> */}
                    {/* </Box>
                    <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                        <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.DELETE} onClick={reset} />
                        <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER}/>
                    </Stack> */}
                </React.Fragment>
            </Paper>

            </Grid>
        </Grid>         
    

    );
});
