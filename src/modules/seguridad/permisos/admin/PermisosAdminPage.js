import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom'
import { Button, Paper, Box, Container, Grid, Typography, Divider, Stack  } from '@mui/material';
import Search from "@material-ui/icons/Search";
import Title from '../../../../framework/layout/dashboard-layout/Title';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import TableAdminPermisos from './TableAdminPermisos';
import HeaderComponent from '../../../../framework/components/form/header/HeaderComponent';

export const PermisosAdminPage = () => {
    const { push } = useHistory()
    const [ form, handleInputChange, reset ] = useForm( {descripcion: ''} );
    const [listTable, setListTable] = useState([]);
    const opcion = JSON.parse(localStorage.getItem('opcion')) || {};
    

    const cargarTablaWithParams = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 80,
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
      { name: '#'},
      { name: 'Perfil'},
      { name: 'Opciones'},
    ];

    return (
        <>
            <Grid container spacing={2} > 
                <HeaderComponent title={opcion?.name} url="/seguridad/permisos/permisos" icon={opcion?.ICON}/>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>
                            <Box >
                                <Title>Perfil - Permisos</Title>
                                <br/>    
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <InputComponent label="Descripción" name="descripcion" onChange={handleInputChange} value={form.descripcion}/>
                                    </Grid>
                                </Grid>
                            </Box>
                            <br/> 
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <Button color="primary" variant="contained" startIcon={<Search />} onClick={cargarTablaWithParams} > Buscar </Button>
                            </Stack>
                        </React.Fragment>
                    </Paper>
                    <br/>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                        <React.Fragment>
                            <TableAdminPermisos columns={headTable} data={listTable} title="Lista de Perfiles"/>
                        </React.Fragment>
                    </Paper>
                </Grid>
            </Grid>
        </>
    );
}
