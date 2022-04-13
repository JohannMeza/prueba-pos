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

export const EmpresasDetailPage = () => {
    const { push } = useHistory();
    const  estado  = [{value: '1', label: 'Activo'},{value: '0', label: 'Inactivo'}];
    const [ grupo_empresarial, setGrupoEmpresarial] = useState([]);
    const [ data, setData ] = useState({ID_GRUPO_EMPRESARIAL: '',RUC: '',RAZON_SOCIAL: '',NOMBRE_COMERCIAL: '', FLG_ESTADO: 1} );
    const handleInputChange = ({ target }) => {
        setData({
            ...data,
            [ target.name ]: target.value
        });
    }

    
    // const param = UrlUtil.getLastPath();
    const id = localStorage.getItem('id');

    const save = () => {       
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 18,
            params: {...data, ID_USER: UserUtil.getUserId(), ID_EMPRESA: id},
            fnOk: (resp) => {
                let message = resp?.message;
                MessageUtil('success','En Hora Buena', message);
                push('/mantenedores/empresas/empresas-admin');
            }
        });
    }


    useEffect(() => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 17,
            fnOk: (resp) => {
                setGrupoEmpresarial(resp.dataList);
            }
        });
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 19,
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
                            <Title>Empresa</Title>
                            <Divider/>
                            <br/>    
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <SelectComponent label="Grupo Empresarial" list={grupo_empresarial} name="ID_GRUPO_EMPRESARIAL" onChange={handleInputChange} value={data.ID_GRUPO_EMPRESARIAL}/>
                            </Grid>   
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <InputComponent label="Ruc" name="RUC" onChange={handleInputChange} value={ data.RUC }/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <InputComponent label="Razón Social" name="RAZON_SOCIAL" onChange={handleInputChange} value={ data.RAZON_SOCIAL }/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <SelectComponent label="Estado" list={estado} name="FLG_ESTADO" onChange={handleInputChange} value={data.FLG_ESTADO}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <InputComponent label="Nombre Comercial" name="NOMBRE_COMERCIAL" onChange={handleInputChange} value={ data.NOMBRE_COMERCIAL }/>
                            </Grid>
                        </Grid>
                        </Box>
                        <br/> 
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Button color="primary" variant="contained" startIcon={<ArrowBackIcon />} onClick={() => push('/mantenedores/empresas/empresas-admin')} > Volver </Button>
                            <Button color="success" variant="contained" startIcon={<Save />} onClick={save} > Guardar </Button>
                        </Stack>
                    </React.Fragment>
                </Paper>
            </>
        )
}