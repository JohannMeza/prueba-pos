import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom';
import { Save } from "@material-ui/icons";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { Button, Paper, Box, Grid, Divider,Stack } from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UserUtil } from '../../../../util/UserUtil';

export const TipoItemDetailPage = () => {
    const { push } = useHistory();
    const [ estado, setEstado] = useState([]);
    const [ tipoQuery, setSelectTipoQuery] = useState([]);
    const [ data, setData ] = useState({DESCRIPCION: '', ESTADO: ''} );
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
            queryId: 43,
            params: {...data, id_user: UserUtil.getUserId(), ID_TIPO_ITEM: id},
            fnOk: (resp) => {
                let message = resp?.message;
                MessageUtil('success','En Hora Buena', message);
                backUrl();
            }
        });
    }

    const backUrl = () => {
        push('/almacen/tipo-item/tipo-item-admin');
    }


    useEffect(() => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 9,
            fnOk: (resp) => {
                setEstado(resp.dataList);
            }
        });

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 42,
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
                            <Title>Tipo de Item</Title>
                            <br/>    
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}>
                                    <InputComponent label="Descripción" name="DESCRIPCION" onChange={handleInputChange} value={data.DESCRIPCION}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}> 
                                    <SelectComponent label="Estado" list={estado} name="ESTADO" onChange={handleInputChange} value={data.ESTADO}/>
                                </Grid>
                            </Grid>
                        </Box>
                        <br/> 
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Button className="button-secondary" size="small" variant="contained" startIcon={<ArrowBackIcon />} onClick={backUrl} > Volver </Button>
                            <Button className="button-principal" size="small" variant="contained" startIcon={<Save />} onClick={save} > Guardar </Button>
                        </Stack>
                    </React.Fragment>
                </Paper>
            </>
        )
}