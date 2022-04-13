import React, { useEffect, useState, useContext } from 'react';
import { useHistory  } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Paper, Box, Grid, Stack, Typography, Switch} from '@mui/material';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { UrlUtil } from '../../../../util/UrlUtil';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { MessageUtil } from '../../../../util/MessageUtil';


export const UnidadMedidaDetailPage = () => {
    const { push } = useHistory();
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const [ context, setContext ] = useContext(Context);
    const [ data, setData ] = useState({ID_UNIDAD_MEDIDA: 0, DESCRIPCION: '', CODIGO_SUNAT: '', ABREVIATURA: '', ESTADO: true} );
    
    const handleInputChange = ({ target }) => {
        setData({...data, [target.name]: (target.type == 'checkbox' || target.type == 'radio') ? target.checked : target.value});
    }

    const id = UrlUtil.getLastPath(window.location.pathname);
    
    const backUrl = () => push('/almacen/unidad-medida/unidad-medida-admin'); 

    const save = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 28,
            params: {...data},
            fnOk: (resp) => {
                let message = resp?.message;
                if(resp?.error){
                    backUrl();
                    return MessageUtil("error","Ocurrió un Error", message);
                } 
                else {
                    backUrl();
                    return MessageUtil("success","En Hora buena!", message);
                }
            }
        });
    }

    const loadUM = () => {
        setContext({...context, loader: true});
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 27,
            params:{ id: (id === 'new' ? 0 : id) },
            fnOk: (resp) => {
                setData({...resp.dataObject})
                if(resp?.dataObject){
                    setData({...resp.dataObject})
                }
                else{
                    setData({...data})
                }
                setContext({...context, loader: false});
            }
        });
    }

    useEffect(() => {
        loadUM();
    }, []);

        return (
            <>
                <Grid container spacing={2} >
                    {/**Datos Generales*/} 
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                            <React.Fragment>
                                <Box >
                                    <Controls.Title>Datos Generales</Controls.Title>
                                    <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                                        <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                            <Controls.InputComponent label="Código Sunat" name="CODIGO_SUNAT" onChange={handleInputChange} value={data.CODIGO_SUNAT}/>
                                        </Grid>
                                        <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                            <Controls.InputComponent label="Descripción" name="DESCRIPCION" onChange={handleInputChange} value={data.DESCRIPCION}/>
                                        </Grid>
                                        <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                            <Controls.InputComponent label="Abreviatura" name="ABREVIATURA" onChange={handleInputChange} value={data.ABREVIATURA}/>
                                        </Grid>
                                        <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}> 
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                                    <Typography>Estado: </Typography>
                                                </Grid>
                                                <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                                                    <Switch name="ESTADO" checked={data.ESTADO ? data.ESTADO : false} onChange={handleInputChange}/>
                                                </Grid>
                                                <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                    <Typography>{ (data.ESTADO) ? ' Activado' : '    Desactivado'}</Typography>
                                                </Grid>
                                            </Stack>
                                        </Grid> 
                                    </Grid>
                                </Box>
                            </React.Fragment>
                        </Paper>
                    </Grid>
                </Grid>
                <br/>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                            <React.Fragment>
                                <Box >
                                <Controls.AuditoriaComponent value={data}/>
                                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                    <Controls.ButtonComponent title="Volver" className="button-secondary" icon={ICON.BACK} onClick={backUrl} />
                                    <Controls.ButtonComponent title="Guardar" className="button-blue" icon={ICON.SAVE} onClick={save} />
                                </Stack>
                                </Box>
                            </React.Fragment>
                        </Paper>
                    </Grid>
                </Grid>
            </>
        )
}