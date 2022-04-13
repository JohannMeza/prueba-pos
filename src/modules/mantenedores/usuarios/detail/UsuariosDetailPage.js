import React, { useEffect } from 'react';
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
import { useForm } from '../../../../hooks/useForm';

export const UsuariosDetailPage = () => {
    const { push } = useHistory();
    const [ tipo_documento, setSelectTipoDocumento] = React.useState([]);
    const [ sexo, setSelectSexo] = React.useState([]);
    const [ tipo_persona, setSelectTipoPersona] = React.useState([]);

    const [ form, handleInputChange, reset ] = useForm( {usuario: 'Luis', id_tipo_documento: '', id_tipo_persona: '', id_sexo: ''} );

    
    const param = UrlUtil.getLastPath();
    const id = Number.isInteger(param);


    useEffect(() => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 1,
            fnOk: (resp) => {
                setSelectTipoDocumento(resp.dataList);
            }
        });

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 2,
            fnOk: (resp) => {
                setSelectSexo(resp.dataList);
            }
        });

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 3,
            fnOk: (resp) => {
                setSelectTipoPersona(resp.dataList);
            }
        });


    }, []);

        return (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <React.Fragment>
                        <br/> 
                        <Box >
                            <Title>Usuarios</Title>
                            <Divider/>
                            <br/>    
                            <Grid container spacing={{ xs: 2, md: 2 }} columns={{ xs: 2, sm: 4, md: 6, lg: 8, xl: 12 }}>
                                <Grid item>
                                    <InputComponent label="Usuario" name="usuario" onChange={handleInputChange} value={form.usuario}/>
                                </Grid>
                                <Grid item> 
                                    <SelectComponent label="Tipo Documento" list={tipo_documento} name="id_tipo_documento" onChange={handleInputChange} value={form.id_tipo_documento}/>
                                </Grid>
                                <Grid item> 
                                    <SelectComponent label="Sexo" list={sexo} name="id_sexo" onChange={handleInputChange} value={form.id_sexo}/>
                                </Grid>
                                <Grid item> 
                                    <SelectComponent label="Tipo Persona" list={tipo_persona} name="id_tipo_persona" onChange={handleInputChange} value={form.id_tipo_persona}/>
                                </Grid>
                            </Grid>
                        </Box>
                        <br/> 
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Button color="primary" variant="contained" startIcon={<ArrowBackIcon />} onClick={() => push('/mantenedores/usuarios/usuarios-admin')} > Volver </Button>
                            <Button color="success" variant="contained" startIcon={<Save />} onClick={() => console.log(form)} > Guardar </Button>
                        </Stack>
                    </React.Fragment>
                </Paper>
              </Grid>
            </Grid>
        )
}