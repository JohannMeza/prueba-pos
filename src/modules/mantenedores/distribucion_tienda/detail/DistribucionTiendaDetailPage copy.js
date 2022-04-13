import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom';
import {Search, Save, Back} from "@material-ui/icons";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { Button, Paper, Box, Container, Grid, Typography, Divider,Stack, MenuItem, InputLabel, FormControl   } from '@mui/material';
import { UrlUtil } from '../../../../util/UrlUtil';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UserUtil } from '../../../../util/UserUtil';

export const DistribucionTiendaDetailPage = () => {
    const { push } = useHistory();
    const  estado  = [{value: '1', label: 'Activo'},{value: '0', label: 'Inactivo'}];
    const [ tienda, setTienda] = useState([]);
    const [ grupo_empresarial, setGrupoEmpresarial] = useState([]);
    const [ data, setData ] = useState({ID_TIENDA: '',ID_DISTRIBUCION_PADRE: '',NOMBRE: '',CANTIDAD: '',OBSERVACION: '', FLG_ESTADO: 1} );
    const [ distribucionTienda, setDistribucionTienda] = useState([]);
    const handleInputChange = ({ target }) => {
        setData({
            ...data,
            [ target.name ]: target.value
        });
    }

    const handleCboChange = ({ target }) => {
        setData({
            ...data,
            [ target.name ]: target.value
        });           
        cargarDistribucionTienda(target.value);     
    }
    
    const cargarDistribucionTienda = (ID_TIENDA) => {  
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 24,
            params: {ID: ID_TIENDA},
            fnOk: (resp) => {
                setDistribucionTienda(resp.dataList);
            }
        });
    }
    
    const id = localStorage.getItem('id');

    const save = () => {       
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 23,
            params: {...data, ID_USER: UserUtil.getUserId(), ID_DISTRIBUCION: id},
            fnOk: (resp) => {
                let message = resp?.message;
                MessageUtil('success','En Hora Buena', message);
                push('/mantenedores/distribucion_tienda/distribucion_tienda-admin');
            }
        });
    }


    useEffect(() => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTienda(resp.dataList);
            }
        });
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 17,
            fnOk: (resp) => {
                setGrupoEmpresarial(resp.dataList);
            }
        });
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 25,
            params:{ id },
            fnOk: (resp) => {
                let response = {...resp.dataObject};            
                if(Object.keys(response).length === 0){
                    setData(data)
                } else {
                    setData(response)
                    cargarDistribucionTienda(response.ID_TIENDA)
                }  
            }
        });
    }, []);

        return (
            <>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <React.Fragment>               
                        <Box >
                            <Title>Distribucion Tienda</Title>
                            <Divider/>
                            <br/>    
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <SelectComponent label="Tienda" list={tienda} name="ID_TIENDA" onChange={handleCboChange} value={data.ID_TIENDA}/>
                            </Grid> 
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <SelectComponent label="Padre" list={distribucionTienda} name="ID_DISTRIBUCION_PADRE" onChange={handleInputChange} value={data.ID_DISTRIBUCION_PADRE}/>
                            </Grid>   
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <InputComponent label="Nombre" name="NOMBRE" onChange={handleInputChange} value={ data.NOMBRE }/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <InputComponent label="Cantidad" name="CANTIDAD" onChange={handleInputChange} value={ data.CANTIDAD }/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <InputComponent label="Observacion" name="OBSERVACION" onChange={handleInputChange} value={ data.OBSERVACION }/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <SelectComponent label="Estado" list={estado} name="FLG_ESTADO" onChange={handleInputChange} value={data.FLG_ESTADO}/>
                            </Grid>                        
                        </Grid>
                        </Box>
                        <br/> 
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Button color="primary" variant="contained" startIcon={<ArrowBackIcon />} onClick={() => push('/mantenedores/distribucion_tienda/distribucion_tienda-admin')} > Volver </Button>
                            <Button color="success" variant="contained" startIcon={<Save />} onClick={save} > Guardar </Button>
                        </Stack>
                    </React.Fragment>
                </Paper>
            </>
        )
}