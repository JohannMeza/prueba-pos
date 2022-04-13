import React, { useEffect, useState, useContext } from 'react';
import { useHistory  } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Paper, Box, Grid, Stack} from '@mui/material';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { UrlUtil } from '../../../../util/UrlUtil';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { MessageUtil } from '../../../../util/MessageUtil';

export const QuerysDetailPage = () => {
    const { push } = useHistory();
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const [ context, setContext ] = useContext(Context);
    const [ tipoQuery, setSelectTipoQuery] = useState([]);
    const [ data, setData ] = useState({descripcion: '', query: '', id_tipo_query: ''} );

    const handleInputChange = ({ target }) => {
        setData({...data, [target.name]: (target.type == 'checkbox' || target.type == 'radio') ? target.checked : target.value});
    }

    const id = UrlUtil.getLastPath(window.location.pathname);
    
    const backUrl = () => push('/mantenedores/querys/querys-admin'); 

    const save = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 7,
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

    const loadTipoQuery = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 5,
            fnOk: (resp) => {
                setSelectTipoQuery(resp.dataList);
            }
        });
    }

    const loadQuery = () => {
        setContext({...context, loader: true});
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 6,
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
        loadTipoQuery();
        loadQuery();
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
                                            <Controls.InputComponent label="Descripción" name="descripcion" onChange={handleInputChange} value={data.descripcion}/>
                                        </Grid>  
                                        <Grid item xs={12} sm={6} md={4} lg={6} xl={6} xxl={6}>
                                            <Controls.TextAreaComponent label="Query" name="query" onChange={handleInputChange} value={data.query}/>
                                        </Grid>  
                                        <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                            <Controls.SelectComponent label="Tipo Query" list={tipoQuery} name="id_tipo_query" onChange={handleInputChange} value={data.id_tipo_query}/>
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