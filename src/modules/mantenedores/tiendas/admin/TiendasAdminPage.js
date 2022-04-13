import React, { useEffect, useState } from 'react';
import { Button, Paper, Box, Container, Grid, Stack, Icon  } from '@mui/material';
import Search from "@material-ui/icons/Search";
import Title from '../../../../framework/layout/dashboard-layout/Title';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { TableAdminTiendas } from './TableAdminTiendas';
import CleaningServicesIcon from '@mui/icons-material/CleaningServices';
import HeaderComponent from '../../../../framework/components/form/header/HeaderComponent';

export const TiendasAdminPage = () => {
    const [ form, handleInputChange, reset ] = useForm( {DESCRIPCION_DETALLADA: '', DESCRIPCION_RESUMIDA: ''} );
    const [listTable, setListTable] = useState([]);
    const opcion = JSON.parse(localStorage.getItem('opcion')) || {};

    const cargarTablaWithParams = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 8,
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
      { name: 'Descripción Detallada'},
      { name: 'Descripción Resumida'},
      { name: 'Estado'},
      { name: 'Opciones'},
    ];

    return (
        <>
            <Grid container spacing={2}> 
                {/* <HeaderComponent title={opcion?.name} url="/mantenedores/tiendas/tiendas" icon={opcion?.ICON}/> */}

                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>
                            <Box sx={{ flexGrow: 1 }}>
                                <Title>Filtros</Title>
                                <br/>    
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                        <InputComponent label="Descripción Detallada" name="DESCRIPCION_DETALLADA" onChange={handleInputChange} value={form.DESCRIPCION_DETALLADA}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                        <InputComponent label="Descripción Resumida" name="DESCRIPCION_RESUMIDA" onChange={handleInputChange} value={form.DESCRIPCION_RESUMIDA}/>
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
                            <TableAdminTiendas columns={headTable} data={listTable} title="Lista de Tiendas"/>
                        </React.Fragment>
                    </Paper>
                </Grid>
            </Grid>
        </>
    );
}
