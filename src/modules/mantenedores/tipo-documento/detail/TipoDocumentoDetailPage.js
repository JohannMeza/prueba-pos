import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom';
import {Search, Save, Back} from "@material-ui/icons";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { Button, Paper, Box, Grid, Divider,Stack, FormControl, Switch, FormControlLabel,TextField } from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UserUtil } from '../../../../util/UserUtil';
import AddIcon from '@mui/icons-material/Add';


export const TipoDocumentoDetailPage = () => {
    const { push } = useHistory();  
    const [ data, setData ] = useState({ID_TIPO_DOCUMENTO: '',FLG_ESTADO: true,FLG_REGISTRO_VENTA: true,FLG_DESTINADO_CLIENTE: true,CODIGO: '',CODIGO_DOCUMENTO: '',DESCRIPCION: '',DESCRIPCION_CORTA: '' ,PREFIJO: '',TEXTO_IMPRESION: ''});

    const handleInputChange = ({ target }) => {
        setData({
            ...data,
            [ target.name ]: (target.type === 'checkbox' || target.type === 'radio') ? target.checked : target.value
        });
    }

    const id = localStorage.getItem('id');

    const save = () => {       
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 61,
            params: {...data, ID_USER: UserUtil.getUserId(), ID_TIPO_DOCUMENTO: id},
            fnOk: (resp) => {
                let message = resp?.message;
                if(message !== null){
                    MessageUtil('success','En Hora Buena', message);
                    push('/mantenedores/tipo-documento/tipo-documento-admin');
                } else {
                    let error = JSON.parse(resp?.error);
                    MessageUtil(error.type,error.title, error.message);
                }
            }
        });
    }


    useEffect(() => {                      
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 62,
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
            <h1>Tipo Documento</h1>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>                   
                        <Box >
                            <Title>DATOS PRINCIPALES</Title>
                            <Divider/>
                            <br/>    

                        <Grid container xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>    

                            <Grid container spacing={2} xs={12} sm={8} md={8} lg={8} xl={8} xxl={8}>
                                <Grid item xs={12} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                    <FormControlLabel label="Estado" labelPlacement="start"
                                    control={ 
                                    <Switch inputProps={{ 'aria-label': 'controlled' }} name="FLG_ESTADO" checked={data.FLG_ESTADO} onChange={handleInputChange}/>
                                    }
                                    />
                                    {data.FLG_ESTADO == true ? "  Activo" : "  Inactivo"}                                
                                </Grid>
                                <Grid item xs={12} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                    <FormControlLabel label="Registro de Venta" labelPlacement="start"
                                    control={ 
                                    <Switch inputProps={{ 'aria-label': 'controlled' }} name="FLG_REGISTRO_VENTA" checked={data.FLG_REGISTRO_VENTA} onChange={handleInputChange}/>
                                    }
                                    />
                                    {data.FLG_REGISTRO_VENTA == true ? "  Activo" : "  Inactivo"}                                
                                </Grid>
                                <Grid item xs={12} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                    <FormControlLabel label="Dest. Cliente" labelPlacement="start"
                                    control={ 
                                    <Switch inputProps={{ 'aria-label': 'controlled' }} name="FLG_DESTINADO_CLIENTE" checked={data.FLG_DESTINADO_CLIENTE} onChange={handleInputChange}/>
                                    }
                                    />
                                    {data.FLG_DESTINADO_CLIENTE == true ? "  Activo" : "  Inactivo"}                                
                                </Grid>
                                <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                    <InputComponent label="Código" name="CODIGO" disabled={true} onChange={handleInputChange} value={data.CODIGO}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                    <InputComponent label="Código de Documento" name="CODIGO_DOCUMENTO" onChange={handleInputChange} value={data.CODIGO_DOCUMENTO}/>
                                </Grid>
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <InputComponent label="Descripcion" name="DESCRIPCION" onChange={handleInputChange} value={data.DESCRIPCION}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                    <InputComponent label="Descripción Corta" name="DESCRIPCION_CORTA" onChange={handleInputChange} value={data.DESCRIPCION_CORTA}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                    <InputComponent label="Prefijo" name="PREFIJO" onChange={handleInputChange} value={data.PREFIJO}/>
                                </Grid>
                            </Grid>
                     
                            <Grid container spacing={2} xs={12} sm={4} md={4} lg={4} xl={4} xxl={4} style={{ marginLeft: "1px" }} >                                
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>                               
                                    <TextField style={{ width: "100%" }} label="Texto de Impresión" name="TEXTO_IMPRESION" variant="outlined" rows={8} multiline
                                    onChange={handleInputChange} value={data.TEXTO_IMPRESION}
                                    />                                                         
                                </Grid>          
                            </Grid>

                        </Grid>

                        </Box>
                        <br/>                                        
                </Paper>
                <br/> 

                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                    <Button color="primary" variant="contained" startIcon={<ArrowBackIcon />} onClick={() => push('/mantenedores/tipo-documento/tipo-documento-admin')} > Volver </Button>
                    <Button color="success" variant="contained" startIcon={<Save />} onClick={save} > Guardar </Button>
                </Stack>
            </>
        )
}