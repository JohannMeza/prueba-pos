import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom'
import { Button, Paper, Box, Stack, Grid  } from '@mui/material';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import TableAdminOrdenProduccion from './TableAdminOrdenProduccion';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import HeaderComponent from '../../../../framework/components/form/header/HeaderComponent';
import {List_Filtros} from '../../../../constants/combosConstants';
import {FilterList,DeleteSweep} from '@mui/icons-material';
import {DateUtil} from '../../../../util/DateUtil';

export const OrdenProduccionAdminPage = () => {
    const { push } = useHistory()
    const [ form, handleInputChange, reset ] = useForm({DESDE: DateUtil.getDateFormat(30) ,HASTA: DateUtil.getDateFormat(0),SUB_ALMACEN: '',FLG_ESTADO: 1});
    const [listTable, setListTable] = useState([]);
    const [ areas, setAreas] = useState([]);
    const [ tienda, setTiendas] = useState([]);
    const [ familias, setFamilias] = useState([]);
    const opcion = JSON.parse(localStorage.getItem('opcion')) || {};

    useEffect(() => {       
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 90,
            fnOk: (resp) => {
                setAreas(resp.dataList);
            }
        });

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
            }
        });

        
    }, []);
    
    const headTable = [      
        { name: 'NUMERACIÓN'},
        { name: 'ÁREA'},
        { name: 'FECHA PROCESO'},
        { name: 'RESPONSABLE'},
        { name: 'ESTADO'},
        { name: 'ACCIONES'}
    ];

    return (
        <Grid container spacing={2} >
            <Grid item xs={12}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                <React.Fragment>                                      
                    <Box >
                        <Title>Filtros de Búsqueda</Title>                                                 
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <SelectComponent label="Tienda" list={tienda} name="TIENDA" onChange={handleInputChange} value={form.TIENDA}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <InputComponent type="date" label="Desde" name="DESDE" onChange={handleInputChange} value={form.DESDE}/>
                            </Grid>  
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <InputComponent type="date" label="Hasta" name="HASTA" onChange={handleInputChange} value={form.HASTA}/>
                            </Grid>  
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <SelectComponent label="Área" list={areas} name="AREA" onChange={handleInputChange} value={form.AREA}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <SelectComponent label="Estado" list={List_Filtros.Estados} name="ESTADO" onChange={handleInputChange} value={form.ESTADO}/>
                            </Grid>
                        </Grid>
                    </Box>
                    <br/>  
                    <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                        <Button variant="contained" className={"button-secondary"} startIcon={<DeleteSweep/>} onClick={reset} > Borrar Selección </Button>
                        <Button variant="contained" className={"button-principal"} startIcon={<FilterList/>} 
                        // onClick={TableAdminOrdenRequerimiento.searchPurchaseOrder(0,10)}
                         > Filtrar </Button>
                    </Stack>
                </React.Fragment>
            </Paper>
            <br/>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                <React.Fragment>
                    <TableAdminOrdenProduccion columns={headTable} params={form} title="Lista de Ordenes de Producción"/>
                </React.Fragment>
            </Paper>
            </Grid>
        </Grid>
                   
       
    );
}
