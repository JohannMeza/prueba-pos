import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom';
import {Search, Save, Back} from "@material-ui/icons";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { Button, Paper, Box, Grid, Typography, Divider,Stack, MenuItem, InputLabel, FormControl, Switch, FormControlLabel } from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UserUtil } from '../../../../util/UserUtil';

export const GuiaRemisionDetailPage = () => {
    const { push } = useHistory();  
    const [ data, setData ] = useState({ID_CLIENTE: '',CODIGO: '',ID_TIPO_CLIENTE: '',TELEFONO: '',ID_TIPO_IDENTIDAD: '',NRO_IDENTIDAD: '' ,RAZON_COMERCIAL: '',RAZON_SOCIAL: '',DIRECCION: '',REFERENCIA: '',OBSERVACION: '',CORREO: '',FLG_CUENTA_CORRIENTE: false,ID_TIPO_CUENTA_CORRIENTE: '',LINEA_CREDITO_CUENTA_CORRIENTE: '',FLG_ESTADO: 1});   
    const  estado  = [{value: '1', label: 'Activo'},{value: '0', label: 'Inactivo'}];  
    const [ tipo_cliente, setTipoCliente] = useState([]);
    const [ tipo_identidad, setTipoIdentidad] = useState([]);
    const [ tipo_cuenta, setTipoCuenta] = useState([]);

    const handleInputChange = ({ target }) => {
        setData({
            ...data,
            [ target.name ]: target.value
        });
    }

    const handleSwitchChange = ({ target }) => {
        setData({
            ...data,
            [ target.name ]: target.checked
        });
    }

    const id = localStorage.getItem('id');

    const save = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 48,
            params: {...data, ID_USER: UserUtil.getUserId(), ID_EMPRESA: id},
            fnOk: (resp) => {
                let message = resp?.message;
                MessageUtil('success','En Hora Buena', message);
                push('/mantenedores/cliente/cliente-admin');
            }
        });
    }


    useEffect(() => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 45,
            fnOk: (resp) => {
                setTipoCliente(resp.dataList);
            }
        });
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 46,
            fnOk: (resp) => {
                setTipoIdentidad(resp.dataList);
            }
        });
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 47,
            fnOk: (resp) => {
                setTipoCuenta(resp.dataList);
            }
        });

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 49,
            params:{ id },
            fnOk: (resp) => {
                let response = {...resp.dataObject};            
                if(Object.keys(response).length === 0){
                    setData(data)
                } else {
                    setData({...resp.dataObject})                    
                } 
            }
        });
    }, []);

        return (
            <>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <React.Fragment>               
                        <Box >
                            <Title>Guía Remisión</Title>
                            <Divider/>
                            <br/>    
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <InputComponent label="Código" name="CODIGO" disabled={true} onChange={handleInputChange} value={ data.CODIGO }/>
                            </Grid>                                                                                                           
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <FormControlLabel label="Estado" labelPlacement="start"
                                control={ 
                                <Switch inputProps={{ 'aria-label': 'controlled' }} name="FLG_CUENTA_CORRIENTE" checked={data.FLG_CUENTA_CORRIENTE} onChange={handleSwitchChange}/>
                                }
                                />                               
                            </Grid>
                        </Grid>
                        </Box>
                        <br/> 
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Button color="primary" variant="contained" startIcon={<ArrowBackIcon />} onClick={() => push('/almacen/guia-remision/guia-remision-admin')} > Volver </Button>
                            <Button color="success" variant="contained" startIcon={<Save />} onClick={save} > Guardar </Button>
                        </Stack>
                    </React.Fragment>
                </Paper>
            </>
        )
}