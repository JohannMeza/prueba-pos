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


export const TipoIdentidadDetailPage = () => {
    const { push } = useHistory();  
    const [ data, setData ] = useState({ID_TIPO_IDENTIDAD: '',FLG_ESTADO: true,FLG_REQUIERE_VALIDACION: true,CODIGO: '',CODIGO_IDENTIDAD: '',DESCRIPCION: '',DESCRIPCION_CORTA: ''});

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
            queryId: 67,
            params: {...data, ID_USER: UserUtil.getUserId(), ID_TIPO_IDENTIDAD: id},
            fnOk: (resp) => {
                let message = resp?.message;
                if(message !== null){
                    MessageUtil('success','En Hora Buena', message);
                    push('/mantenedores/tipo-identidad/tipo-identidad-admin');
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
            queryId: 68,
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
                        <Box >
                            <Title>DATOS PRINCIPALES</Title>
                            <Divider/>
                            <br/>    

                        <Grid container xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>    

                            <Grid container spacing={2} xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                    <FormControlLabel label="Estado" labelPlacement="start"
                                    control={ 
                                    <Switch inputProps={{ 'aria-label': 'controlled' }} name="FLG_ESTADO" checked={data.FLG_ESTADO} onChange={handleInputChange}/>
                                    }
                                    />
                                    {data.FLG_ESTADO == true ? "  Activo" : "  Inactivo"}                                
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                    <FormControlLabel label="Requiere Validación" labelPlacement="start"
                                    control={ 
                                    <Switch inputProps={{ 'aria-label': 'controlled' }} name="FLG_REQUIERE_VALIDACION" checked={data.FLG_REQUIERE_VALIDACION} onChange={handleInputChange}/>
                                    }
                                    />
                                    {data.FLG_REQUIERE_VALIDACION == true ? "  Activo" : "  Inactivo"}                                
                                </Grid>                                                          
                            </Grid>

                            <Grid container spacing={2} xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                    <InputComponent label="Código" name="CODIGO" disabled={true} onChange={handleInputChange} value={data.CODIGO}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                    <InputComponent label="Código de Identidad" name="CODIGO_IDENTIDAD" onChange={handleInputChange} value={data.CODIGO_IDENTIDAD}/>
                                </Grid>
                                <Grid item xs={6} sm={8} md={8} lg={8} xl={8} xxl={8}>
                                    <InputComponent label="Descripcion" name="DESCRIPCION" onChange={handleInputChange} value={data.DESCRIPCION}/>
                                </Grid>
                                <Grid item xs={6} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                    <InputComponent label="Descripción Corta" name="DESCRIPCION_CORTA" onChange={handleInputChange} value={data.DESCRIPCION_CORTA}/>
                                </Grid>                         
                            </Grid>

                        </Grid>

                        </Box>
                        <br/>                                        
                </Paper>
                <br/> 

                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                    <Button color="primary" variant="contained" startIcon={<ArrowBackIcon />} onClick={() => push('/mantenedores/tipo-identidad/tipo-identidad-admin')} > Volver </Button>
                    <Button color="success" variant="contained" startIcon={<Save />} onClick={save} > Guardar </Button>
                </Stack>
            </>
        )
}