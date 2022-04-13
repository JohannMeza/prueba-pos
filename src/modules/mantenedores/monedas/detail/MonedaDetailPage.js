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

export const MonedaDetailPage = () => {
    const { push } = useHistory();  
    const [ data, setData ] = useState({ID_MONEDA: '',CODIGO_SUNAT: '',DESCRIPCION: '',PAIS: '',SIMBOLO: '',FLG_ESTADO: true});   
        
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
            queryId: 88,
            params: {...data, ID_USER: UserUtil.getUserId(), ID_MONEDA: id},
            fnOk: (resp) => {
                let message = resp?.message;
                if(message !== null){
                    MessageUtil('success','En Hora Buena', message);
                    push('/mantenedores/moneda/moneda-admin');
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
            queryId: 89,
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
                            <Title>Monedas</Title>
                            <Divider/>
                            <br/>    
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <InputComponent label="Código Sunat" name="CODIGO_SUNAT" disabled={!data.FLG_ESTADO} onChange={handleInputChange} value={ data.CODIGO_SUNAT }/>
                            </Grid>                            
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <InputComponent label="Descripción" name="DESCRIPCION" disabled={!data.FLG_ESTADO} onChange={handleInputChange} value={ data.DESCRIPCION }/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <InputComponent label="País" name="PAIS" disabled={!data.FLG_ESTADO} onChange={handleInputChange} value={ data.PAIS }/>
                            </Grid>  
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <InputComponent label="Símbolo" name="SIMBOLO" disabled={!data.FLG_ESTADO} onChange={handleInputChange} value={ data.SIMBOLO }/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <FormControlLabel label="Estado" labelPlacement="start"
                                control={ 
                                <Switch inputProps={{ 'aria-label': 'controlled' }} name="FLG_ESTADO" checked={data.FLG_ESTADO} onChange={handleInputChange}/>
                                }
                                />
                            </Grid>
                        </Grid>
                        </Box>
                        <br/>
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Button color="primary" variant="contained" startIcon={<ArrowBackIcon />} onClick={() => push('/mantenedores/moneda/moneda-admin')} > Volver </Button>
                            <Button color="success" variant="contained" startIcon={<Save />} onClick={save} > Guardar </Button>
                        </Stack>
                    </React.Fragment>
                </Paper>
            </>
        )
}
