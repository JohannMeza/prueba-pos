import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom';
import {Search, Save, Back} from "@material-ui/icons";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { Button, Paper, Box, Grid, Divider,Stack } from '@mui/material';
import { UrlUtil } from '../../../../util/UrlUtil';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UserUtil } from '../../../../util/UserUtil';

export const TiendasDetailPage = () => {
    const { push } = useHistory();
    const [ estado, setEstado] = useState([]);
    const [ empresa, setEmpresa] = useState([]);
    const [ data, setData ] = useState({ID_EMPRESA: '',DESCRIPCION_DETALLADA: '', DESCRIPCION_RESUMIDA: '', ENLACE_CONTABLE: '', ESTADO: ''} );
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
            queryId: 10,
            params: {...data, id_user: UserUtil.getUserId(), ID_TIENDA: id},
            fnOk: (resp) => {
                let message = resp?.message;
                MessageUtil('success','En Hora Buena', message);
                backUrl();
            }
        });
    }

    const backUrl = () => {
        push('/mantenedores/tiendas/tiendas-admin');
    }

    useEffect(() => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 20,
            fnOk: (resp) => {
                setEmpresa(resp.dataList);
            }
        });
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 9,
            fnOk: (resp) => {
                setEstado(resp.dataList);
            }
        });
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 11,
            params:{ ID_TIENDA: id },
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
                            <Title>Tienda</Title>
                            <Divider/>
                            <br/>    
                            <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}> 
                                <SelectComponent label="Empresa" list={empresa} name="ID_EMPRESA" onChange={handleInputChange} value={data.ID_EMPRESA}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}>
                                <InputComponent label="Descripción Detallada" name="DESCRIPCION_DETALLADA" onChange={handleInputChange} value={data.DESCRIPCION_DETALLADA}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}>
                                <InputComponent label="Descripción Resumida" name="DESCRIPCION_RESUMIDA" onChange={handleInputChange} value={data.DESCRIPCION_RESUMIDA}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}>
                                <InputComponent label="Enlace Contable" name="ENLACE_CONTABLE" onChange={handleInputChange} value={data.ENLACE_CONTABLE}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}> 
                                <SelectComponent label="Estado" list={estado} name="ESTADO" onChange={handleInputChange} value={data.ESTADO}/>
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