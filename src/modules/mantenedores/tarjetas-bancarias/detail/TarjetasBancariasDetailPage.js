import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom';
import { Save } from "@material-ui/icons";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { Button, Paper, Box, Grid, Divider,Stack, FormControlLabel, Switch } from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UserUtil } from '../../../../util/UserUtil';

export const TarjetasBancariasDetailPage = () => {
    const { push } = useHistory();
    const [ enlace, setEnlace] = useState([]);
    const [ data, setData ] = useState({CODIGO: '', DESCRIPCION: '', DESCRIPCION_CORTA: '', REPRESENTANTE: '', FACTOR_RETENCION: '', CUENTA_CONTABLE: '', CUENTA_CONTABLE_COMISION: '', ID_ENLACE_INTEGRACION: '',  ESTADO: ''} );

    const handleInputChange = ({ target }) => {
        setData({
            ...data,
            [ target.name ]: ((target.type === 'checkbox' || target.type === 'radio') ? target.checked : target.value)
        });
    }

    
    // const param = UrlUtil.getLastPath();
    const id = localStorage.getItem('id');

    const save = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 64,
            params: {...data, id_user: UserUtil.getUserId(), ID_TARJETA_BANCARIA: id},
            fnOk: (resp) => {
                let message = resp?.message;
                MessageUtil('success','En Hora Buena', message);
                backUrl();
            }
        });
    }

    const backUrl = () => {
        push('/mantenedores/tarjetas-bancarias/tarjetas-bancarias-admin');
    }


    useEffect(() => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 63,
            fnOk: (resp) => {
                setEnlace(resp.dataList);
            }
        });

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 65,
            params:{ id },
            fnOk: (resp) => {
                setData({...resp.dataObject})
            }
        });
    }, []);

        return (
            <>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <React.Fragment>
                        <br/> 
                        <Box >
                            <Title>Tarjeta Bancaria</Title>
                            <Divider/>
                            <br/>    
                            <Grid container spacing={2}>
                                
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}> 
                                    <InputComponent label="Código" name="CODIGO" onChange={handleInputChange} value={data.CODIGO} disabled={true}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}> 
                                    <InputComponent label="Descripción Detallada" name="DESCRIPCION" onChange={handleInputChange} value={data.DESCRIPCION}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}>
                                    <InputComponent label="Descripción Resumida" name="DESCRIPCION_CORTA" onChange={handleInputChange} value={data.DESCRIPCION_CORTA}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}> 
                                    <InputComponent label="Representante" name="REPRESENTANTE" onChange={handleInputChange} value={data.REPRESENTANTE}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}>
                                    <InputComponent label="Factor de Retención" name="FACTOR_RETENCION" onChange={handleInputChange} value={data.FACTOR_RETENCION} type="number"/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}>
                                    <InputComponent label="Cuenta Contable" name="CUENTA_CONTABLE" onChange={handleInputChange} value={data.CUENTA_CONTABLE}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}> 
                                    <InputComponent label="Cuenta Contable Comisión" name="CUENTA_CONTABLE_COMISION" onChange={handleInputChange} value={data.CUENTA_CONTABLE_COMISION}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}> 
                                    <SelectComponent label="Enlace Integración" list={enlace} name="ID_ENLACE_INTEGRACION" onChange={handleInputChange} value={data.ID_ENLACE_INTEGRACION}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={6} lg={4} xl={4} xxl={4}>
                                    <FormControlLabel label="Estado" labelPlacement="start"
                                    control={ <Switch inputProps={{ 'aria-label': 'controlled' }} name="ESTADO" checked={data.ESTADO} onChange={handleInputChange}/> }
                                    />                    
                                </Grid>
                            </Grid>
                        </Box>
                        <br/> 
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Button color="primary" variant="contained" startIcon={<ArrowBackIcon />} onClick={backUrl} > Volver </Button>
                            <Button color="success" variant="contained" startIcon={<Save />} onClick={save} > Guardar </Button>
                        </Stack>
                    </React.Fragment>
                </Paper>
            </>
        )
}