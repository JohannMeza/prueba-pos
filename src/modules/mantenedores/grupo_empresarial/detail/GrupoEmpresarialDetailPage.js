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

export const GrupoEmpresarialDetailPage = () => {
    const { push } = useHistory();
    const  estado  = [{value: '1', label: 'Activo'},{value: '0', label: 'Inactivo'}];
    const [ data, setData ] = useState({NOMBRE: '', FLG_ESTADO: ''} );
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
            queryId: 15,
            params: {...data, ID_USER: UserUtil.getUserId(), ID_GRUPO_EMPRESARIAL: id},
            fnOk: (resp) => {
                let message = resp?.message;
                MessageUtil('success','En Hora Buena', message);
                push('/mantenedores/grupo_empresarial/grupo_empresarial-admin');
            }
        });
    }


    useEffect(() => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 16,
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
                        <Box >
                            <Title>Grupo Empresarial</Title>
                            <Divider/>
                            <br/>    
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <InputComponent label="Nombre" name="NOMBRE" onChange={handleInputChange} value={ data.NOMBRE }/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <SelectComponent label="Estado" list={estado} name="FLG_ESTADO" onChange={handleInputChange} value={data.FLG_ESTADO}/>
                            </Grid>                         
                        </Grid>
                        </Box>
                        <br/> 
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Button color="primary" variant="contained" startIcon={<ArrowBackIcon />} onClick={() => push('/mantenedores/grupo_empresarial/grupo_empresarial-admin')} > Volver </Button>
                            <Button color="success" variant="contained" startIcon={<Save />} onClick={save} > Guardar </Button>
                        </Stack>
                    </React.Fragment>
                </Paper>
            </>
        )
}