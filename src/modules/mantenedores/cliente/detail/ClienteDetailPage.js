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
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

function TabPanel(props) {
    const { children, value, index, ...other } = props;
  
    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && (
          <Box sx={{ p: 3 }}>
            <Typography>{children}</Typography>
          </Box>
        )}
      </div>
    );
  }


TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
  };

function a11yProps(index) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }


export const ClienteDetailPage = () => {
    const { push } = useHistory();  
    const [ data, setData ] = useState({ID_CLIENTE: '',CODIGO: '',ID_TIPO_CLIENTE: '',TELEFONO: '',ID_TIPO_IDENTIDAD: '',NRO_IDENTIDAD: '' ,RAZON_COMERCIAL: '',RAZON_SOCIAL: '',DIRECCION: '',REFERENCIA: '',OBSERVACION: '',CORREO: '',FLG_CUENTA_CORRIENTE: false,ID_TIPO_CUENTA_CORRIENTE: '',LINEA_CREDITO_CUENTA_CORRIENTE: '',FLG_ESTADO: 1});   
    const  estado  = [{value: '1', label: 'Activo'},{value: '0', label: 'Inactivo'}];  
    const [ tipo_cliente, setTipoCliente] = useState([]);
    const [ tipo_identidad, setTipoIdentidad] = useState([]);
    const [ tipo_cuenta, setTipoCuenta] = useState([]);
    const [ cuentaCorriente, setCuentaCorriente] = useState(true);

    const handleInputChange = ({ target }) => {
        setData({
            ...data,
            [ target.name ]: target.value
        });
    }

    const handleSwitchChange = ({ target }) => {
        setCuentaCorriente(target.checked)
        setData({
            ...data,
            [ target.name ]: target.checked
        });
    }

    const id = localStorage.getItem('id');

    const save = () => {       
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 48,
            params: {...data, ID_USER: UserUtil.getUserId(), ID_EMPRESA: id},
            fnOk: (resp) => {
                let message = resp?.message;
                MessageUtil('success','En Hora Buena', message);
                push('/mantenedores/cliente/cliente-admin');
            }
        });
    }


    useEffect(() => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 45,
            fnOk: (resp) => {
                setTipoCliente(resp.dataList);
            }
        });
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 46,
            fnOk: (resp) => {
                setTipoIdentidad(resp.dataList);
            }
        });
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 47,
            fnOk: (resp) => {
                setTipoCuenta(resp.dataList);
            }
        });

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 49,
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

    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
      setValue(newValue);
    };




        return (
            <>
            <Box sx={{ width: '100%' }}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                    <Tab label="Cliente" {...a11yProps(0)} />
                    <Tab label="Linea de Credito" {...a11yProps(1)} />
                    {/* <Tab label="Item Three" {...a11yProps(2)} /> */}
                    </Tabs>
                </Box>
                <TabPanel value={value} index={0}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                        <React.Fragment>               
                            <Box >
                                <Title>Cliente</Title>
                                <Divider/>
                                <br/>    
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                    <InputComponent label="Código" name="CODIGO" onChange={handleInputChange} value={ data.CODIGO }/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                    <SelectComponent label="Tipo Cliente" list={tipo_cliente} name="ID_TIPO_CLIENTE" onChange={handleInputChange} value={data.ID_TIPO_CLIENTE}/>
                                </Grid>   
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                    <InputComponent label="Teléfono" name="TELEFONO" onChange={handleInputChange} value={ data.TELEFONO }/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                    <SelectComponent label="Tipo Identidad" list={tipo_identidad} name="ID_TIPO_IDENTIDAD" onChange={handleInputChange} value={data.ID_TIPO_IDENTIDAD}/>
                                </Grid>   
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                    <InputComponent label="Nro. Identidad" name="NRO_IDENTIDAD" onChange={handleInputChange} value={ data.NRO_IDENTIDAD }/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                    <InputComponent label="Razón Comercial" name="RAZON_COMERCIAL" onChange={handleInputChange} value={ data.RAZON_COMERCIAL }/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                    <InputComponent label="Razón Social" name="RAZON_SOCIAL" onChange={handleInputChange} value={ data.RAZON_SOCIAL }/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                    <InputComponent label="Dirección" name="DIRECCION" onChange={handleInputChange} value={ data.DIRECCION }/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                    <InputComponent label="Referencia" name="REFERENCIA" onChange={handleInputChange} value={ data.REFERENCIA }/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                    <InputComponent label="Observación" name="OBSERVACION" onChange={handleInputChange} value={ data.OBSERVACION }/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                    <InputComponent label="Correo" name="CORREO" onChange={handleInputChange} value={ data.CORREO }/>
                                </Grid>                                
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                    <SelectComponent label="Estado" list={estado} name="FLG_ESTADO" onChange={handleInputChange} value={data.FLG_ESTADO}/>
                                </Grid>
                            </Grid>
                            </Box>
                            <br/> 
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <Button color="primary" variant="contained" startIcon={<ArrowBackIcon />} onClick={() => push('/mantenedores/cliente/cliente-admin')} > Volver </Button>
                                <Button color="success" variant="contained" startIcon={<Save />} onClick={save} > Guardar </Button>
                            </Stack>
                        </React.Fragment>
                    </Paper>
                </TabPanel>
                <TabPanel value={value} index={1}>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <React.Fragment>               
                        <Box >
                            <Title>Linea de Credito</Title>
                            <Divider/>
                            <br/>    
                        <Grid container spacing={2}>                                                        
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                            <FormControlLabel label="Flag C. Corriente" labelPlacement="start"
                            control={ 
                            <Switch inputProps={{ 'aria-label': 'controlled' }} name="FLG_CUENTA_CORRIENTE" checked={data.FLG_CUENTA_CORRIENTE} onChange={handleSwitchChange}/>
                            }
                            />
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <SelectComponent label="Tipo Cuenta" list={tipo_cuenta} disabled={!cuentaCorriente} name="ID_TIPO_CUENTA_CORRIENTE" onChange={handleInputChange} value={data.ID_TIPO_CUENTA_CORRIENTE}/>
                            </Grid> 
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <InputComponent label="Linea de Credito" name="LINEA_CREDITO_CUENTA_CORRIENTE" disabled={!cuentaCorriente} onChange={handleInputChange} value={ data.LINEA_CREDITO_CUENTA_CORRIENTE }/>
                            </Grid>                            
                        </Grid>
                        </Box>
                        <br/> 
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Button color="primary" variant="contained" startIcon={<ArrowBackIcon />} onClick={() => push('/mantenedores/cliente/cliente-admin')} > Volver </Button>
                            <Button color="success" variant="contained" startIcon={<Save />} onClick={save} > Guardar </Button>
                        </Stack>
                    </React.Fragment>
                </Paper>
                </TabPanel>
                <TabPanel value={value} index={2}>
                    Item Three
                </TabPanel>
            </Box>

            </>
        )
}