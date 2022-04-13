import React, { useEffect, useState } from 'react';
import { Button, Paper, Box, Container, Grid, Typography, Divider, Stack  } from '@mui/material';
import Search from "@material-ui/icons/Search";
import Title from '../../../../framework/layout/dashboard-layout/Title';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import ListaTiposCancelacionAdminPage from './ListaTiposCancelacionAdminPage';
import HeaderComponent from '../../../../framework/components/form/header/HeaderComponent';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import { List_Filtros } from '../../../../constants/combosConstants';
import { useHistory  } from 'react-router-dom'
import AddIcon from '@mui/icons-material/Add';


export const TiposCancelacionAdminPage = () => {
    
    const { push } = useHistory()
    const [ form, handleInputChange, reset ] = useForm({DESCRIPCION: '',ID_TIPO_FILTRO:'',FLG_ESTADO: 1});
    const [ listTable, setListTable ] = useState([]);
    

    const cargarTablaWithParams = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 71,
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
      { name: 'Código'},
      { name: 'Descripción Detallada'},
      { name: 'Descripción Resumida'},
      { name: 'Estado'},
      { name: 'Opciones'}
    ];

    const newButton = () => {
        localStorage.removeItem('id');
        const url = '/mantenedores/tipos-cancelacion/tipos-cancelacion'
        push(url);
    }

    return (
        <>
            
            {/* <HeaderComponent>
                <Button 
                color="success" 
                variant="contained" 
                startIcon={<AddIcon />} 
                onClick={newButton} > 
                Nuevo 
                </Button>
            </HeaderComponent> */}
            <Grid container spacing={2} > 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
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
                                        <SelectComponent label="Filtros" list={List_Filtros.TarjetasBancarias} name="ID_TIPO_FILTRO" onChange={handleInputChange} value={form.ID_TIPO_FILTRO}/>
                                    </Grid> 
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <SelectComponent label="Estado" list={List_Filtros.Estados} name="FLG_ESTADO" onChange={handleInputChange} value={form.FLG_ESTADO}/>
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
                            <ListaTiposCancelacionAdminPage columns={headTable} data={listTable} title="Lista de Tipos de Cancelación"/>
                        </React.Fragment>
                    </Paper>
                </Grid>
            </Grid>
        </>
    );
}
