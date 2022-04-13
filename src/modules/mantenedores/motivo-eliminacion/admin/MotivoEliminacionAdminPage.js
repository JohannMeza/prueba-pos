import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom'
import { Button, Paper, Box, Typography, Divider, Stack, Icon, Grid  } from '@mui/material';
import Search from "@material-ui/icons/Search";
import Title from '../../../../framework/layout/dashboard-layout/Title';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import ListaMotivoEliminacionAdminPage from './ListaMotivoEliminacionAdminPage';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import CleaningServicesIcon from '@mui/icons-material/CleaningServices';
import HeaderComponent from '../../../../framework/components/form/header/HeaderComponent';
import {List_Filtros} from '../../../../constants/combosConstants';

export const MotivoEliminacionAdminPage = () => {
    const { push } = useHistory()
    const [ form, handleInputChange, reset ] = useForm({DESCRIPCION: '',ID_TIPO_FILTRO:'',FLG_ESTADO: 1});
    const [listTable, setListTable] = useState([]);
    const opcion = JSON.parse(localStorage.getItem('opcion')) || {};

    const cargarTablaWithParams = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 77,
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
        { name: 'Código'},
        { name: 'Descripción'},
        { name: 'Descripción Corta'}, 
        { name: 'Estado'},
        { name: 'Acciones'}
    ];

    return (
        <Grid container spacing={3} >  
            {/* <HeaderComponent title={opcion?.name} url="/mantenedores/motivo-eliminacion/motivo-eliminacion" icon={opcion?.ICON}/>       */}

            <Grid item xs={12}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                <React.Fragment>                                      
                    <Box >
                        <Title>Filtros</Title>                                 
                        <br/>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <InputComponent label="¿Qué desea buscar?" name="DESCRIPCION" onChange={handleInputChange} value={form.DESCRIPCION}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <SelectComponent label="Filtros" list={List_Filtros.MotivoEliminacion} name="ID_TIPO_FILTRO" onChange={handleInputChange} value={form.ID_TIPO_FILTRO}/>
                            </Grid> 
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <SelectComponent label="Estado" list={List_Filtros.Estados} name="FLG_ESTADO" onChange={handleInputChange} value={form.FLG_ESTADO}/>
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
                    <ListaMotivoEliminacionAdminPage columns={headTable} data={listTable} title="Lista de Motivos Eliminación"/>
                </React.Fragment>
            </Paper>
            </Grid>
        </Grid>
                   
       
    );
}
