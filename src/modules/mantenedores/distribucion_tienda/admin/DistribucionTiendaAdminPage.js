import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom'
import { Button, Paper, Box, Container, Grid, Typography, Divider, Stack, Icon  } from '@mui/material';
import Search from "@material-ui/icons/Search";
import { Add } from '@material-ui/icons';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import TableAdminEmpresas from './TableAdminDistribucionTienda';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import CleaningServicesIcon from '@mui/icons-material/CleaningServices';
import HeaderComponent from '../../../../framework/components/form/header/HeaderComponent';

export const DistribucionTiendaAdminPage = () => {
    const { push } = useHistory()
    const [ form, handleInputChange, reset ] = useForm( {ID_TIENDA: '',DESCRIPCION: '',FLG_ESTADO: 1} );
    const [listTable, setListTable] = useState([]);
    const estado = [{value: '1', label: 'Activo'},{value: '0', label: 'Inactivo'}];
    const opcion = JSON.parse(localStorage.getItem('opcion')) || {};
    const [ tienda, setTienda] = useState([]);

    const cargarTablaWithParams = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 21,
            params: {...form},
            fnOk: (resp) => {
                setListTable(resp.dataList);
            }
        });
    }

    const cargarTiendas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTienda(resp.dataList);
            }
        });
    }

    useEffect(() => {
        cargarTablaWithParams();
        cargarTiendas();
    }, []);
    
    const headTable = [
      { name: 'Id'},         
      { name: 'Nombre'},
      { name: 'Nombre Corto'}, 
      { name: 'Estado'},
      { name: 'Opciones'},
    ];

    return (
        <Grid container spacing={3} >  
            {/* <HeaderComponent title={opcion?.name} url="/mantenedores/distribucion_tienda/distribucion_tienda" icon={opcion?.ICON}/>       */}

            <Grid item xs={12}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                <React.Fragment>                                      
                    <Box >
                        <Title>Filtros</Title>                               
                        <br/>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <SelectComponent label="Tienda" list={tienda} name="ID_TIENDA" onChange={handleInputChange} value={form.ID_TIENDA}/>
                            </Grid>  
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <InputComponent label="Descripción" name="DESCRIPCION" onChange={handleInputChange} value={form.DESCRIPCION}/>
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
                    <TableAdminEmpresas columns={headTable} data={listTable} title="Lista de Distribucion"/>
                </React.Fragment>
            </Paper>
            </Grid>
        </Grid>
                   
       
    );
}
