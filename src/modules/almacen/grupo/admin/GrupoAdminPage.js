import React, { useEffect, useState } from 'react';
import { Button, Paper, Box, Container, Grid, Typography, Divider, Stack  } from '@mui/material';
import Search from "@material-ui/icons/Search";
import Title from '../../../../framework/layout/dashboard-layout/Title';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import ListaGrupoAdminPage from './ListaGrupoAdminPage';
import HeaderComponent from '../../../../framework/components/form/header/HeaderComponent';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';

export const GrupoAdminPage = () => {
    const [ form, handleInputChange, reset ] = useForm( {DESCRIPCION: '', ID_FAMILIA: '' });
    const [ familia, setFamilia] = useState([]);
    const [listTable, setListTable] = useState([]);
    const opcion = JSON.parse(localStorage.getItem('opcion')) || {};
    

    const cargarTablaWithParams = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 33,
            fnOk: (resp) => {
                setFamilia(resp.dataList);
            }
        });

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 34,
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
      { name: 'Familia'},
      { name: 'Descripción'},
      { name: 'Opciones'},
    ];

    return (
        <>
            <Grid container spacing={2} > 
                <HeaderComponent title={opcion?.name} url="/almacen/grupo/grupo" icon={opcion?.ICON}/>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>
                            <Box >
                                <Title>Filtros</Title>
                                <br/>    
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}> 
                                        <SelectComponent label="Familia" list={familia} name="ID_FAMILIA" onChange={handleInputChange} value={form.ID_FAMILIA}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <InputComponent label="Descripción" name="DESCRIPCION" onChange={handleInputChange} value={form.DESCRIPCION}/>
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
                            <ListaGrupoAdminPage columns={headTable} data={listTable} title="Lista de Grupos"/>
                        </React.Fragment>
                    </Paper>
                </Grid>
            </Grid>
        </>
    );
}
