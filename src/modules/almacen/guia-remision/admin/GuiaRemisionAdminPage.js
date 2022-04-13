import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom'
import { Button, Paper, Box, Typography, Divider, Stack, Icon, Grid  } from '@mui/material';
import Search from "@material-ui/icons/Search";
import Title from '../../../../framework/layout/dashboard-layout/Title';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import TableAdminGuiaRemision from './TableAdminGuiaRemision';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import CleaningServicesIcon from '@mui/icons-material/CleaningServices';
import HeaderComponent from '../../../../framework/components/form/header/HeaderComponent';

export const GuiaRemisionAdminPage = () => {
    const { push } = useHistory()
    const [ form, handleInputChange, reset ] = useForm( {CORRELATIVO: '',ID_PROVEEDOR:'',FLG_ESTADO: 1} );
    const [listTable, setListTable] = useState([]);
    const estado = [{value: '1', label: 'Activo'},{value: '0', label: 'Inactivo'}];
    const proveedor = [{value: '1', label: 'PEPITO'},{value: '2', label: 'JUAN'},{value: '3', label: 'KEYLA SA'}];
    const opcion = JSON.parse(localStorage.getItem('opcion')) || {};

    const cargarTablaWithParams = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 99999,
            params: {...form},
            fnOk: (resp) => {
                setListTable(resp.dataList);
            }
        });
    }

    useEffect(() => {
        cargarTablaWithParams();
    }, []);
    
    const headTable = [
      { name: 'Id'},      
      { name: 'Correlativo'},
      { name: 'F. Registro'},
      { name: 'Cliente'},
      { name: 'Dirección'},
      { name: 'Transportista'},    
      { name: 'Motivo'},
      { name: 'Estado'},
      { name: 'Opciones'},
    ];

    return (
        <Grid container spacing={3} >  
            <HeaderComponent title={opcion?.name} url="/almacen/guia-remision/guia-remision" icon={opcion?.ICON}/>
            <Grid item xs={12}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                <React.Fragment>                                      
                    <Box >
                        <Title>Filtros</Title>  
                        <Divider />                 
                        <br/>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <InputComponent label="Correlativo" name="CORRELATIVO" onChange={handleInputChange} value={form.CORRELATIVO}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <SelectComponent label="Cliente" list={proveedor} name="ID_PROVEEDOR" onChange={handleInputChange} value={form.ID_PROVEEDOR}/>
                            </Grid>   
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <SelectComponent label="Estado" list={estado} name="FLG_ESTADO" onChange={handleInputChange} value={form.FLG_ESTADO}/>
                            </Grid>                         
                        </Grid>
                    </Box>
                    <br/>  
                    <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                        <Button color="primary" variant="contained" startIcon={<Search />} onClick={cargarTablaWithParams} > Buscar </Button>
                        <Button color="primary" variant="contained" startIcon={<CleaningServicesIcon />} onClick={reset} > Limpiar </Button>
                    </Stack>
                </React.Fragment>
            </Paper>
            <br/>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                <React.Fragment>
                    <TableAdminGuiaRemision columns={headTable} data={listTable} title="Lista de Guías de Remisión"/>
                </React.Fragment>
            </Paper>
            </Grid>
        </Grid>
    );
}
