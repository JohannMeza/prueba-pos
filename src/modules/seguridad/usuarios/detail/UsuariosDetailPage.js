import React, { useEffect, useState, memo, useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { useFormValidation } from '../../../../hooks/useFormValidation';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Table, TableBody, TableCell,TableContainer, TableHead, Grid, Stack, TableRow, Paper, Box, Typography,Switch} from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { MessageUtil } from '../../../../util/MessageUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { ConfiguracionComponent } from '../storage/ConfiguracionComponent';
import Fingerprint from '@mui/icons-material/Fingerprint';

export const UsuariosDetailPage = memo(() => {
    const { push } = useHistory();
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const { setLoader } = useContext(Context);
    const initialValues = {
        ID_USUARIO: localStorage.getItem('id'),
        CODIGO: '',
        NOMBRE_USUARIO: '',
        NOMBRE_USUARIO_COMPLETO: '',
        ID_PERFIL: 0,
        OBSERVACION: '',
        PASSWORD: '',
        HUELLA:'',        
        TIENDAS: [],
        ID_ESTADO: true,
        ID_ESTADO_OLD:true,
        ESTADO: 'NUEVO',       
        };
    const backUrl = () => push('/seguridad/usuarios/usuarios-admin');

    const validate = (fieldValues = data) => {
        let temp = { ...errors }
        if ('NOMBRE_USUARIO' in fieldValues){
            temp.NOMBRE_USUARIO = (fieldValues.NOMBRE_USUARIO == '') ? 'Ingresar Nombre Usuario!' : '';
        }
        if ('NOMBRE_USUARIO_COMPLETO' in fieldValues){
            temp.NOMBRE_USUARIO_COMPLETO = (fieldValues.NOMBRE_USUARIO_COMPLETO == '') ? 'Ingresar Nombre Usuario Completo!' : '';
        }
        if ('ID_PERFIL' in fieldValues){
            temp.ID_PERFIL = (fieldValues.ID_PERFIL == 0) ? 'Seleccionar Perfil!' : '';
        }
        if ('PASSWORD' in fieldValues){
            temp.PASSWORD = (fieldValues.PASSWORD == '' ? 'Ingresar Contraseña!' 
            : fieldValues.PASSWORD.length < 4 ? '4 Dígitos mínimo!'
            : fieldValues.PASSWORD.length > 6 ? '6 Dígitos máximo!'
            : !isNaN(fieldValues.PASSWORD) == false ? 'Solo números'
            : '');
        }
        if ('TIENDAS' in fieldValues){
            temp.TIENDAS = (fieldValues?.TIENDAS?.length == 0) ? 'Ingresar Tienda!' : '';
        }
        setErrors({ ...temp })
        if (fieldValues == data){
            return Object.values(temp).every(x => x == "")
        }
    }
    
    const { data, setData, errors, setErrors, handleInputFormChange, resetForm} = useFormValidation(initialValues, true, validate);    
    const [ tiendas, setTiendas ] = useState([]);
    const [ perfiles, setPerfiles ] = useState([]);
    const [ disabled ] = ConfiguracionComponent(data);
    const [ tiendasSelect, setTiendasSelect ] = useState([]);
    const [ showPassword, setShowPassword ] = useState(false);
     

    const save = () => {
        if(validate()){
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 207,
                params: {...data},
                fnOk: (resp) => {
                    let message = resp?.message;                    
                    if(message !== null){
                        MessageUtil('success','En Hora Buena', message);
                        push('/seguridad/usuarios/usuarios-admin');
                    } else {
                        let error = JSON.parse(resp?.error);
                        MessageUtil(error.type,error.title, error.message);
                    }
                }
            });
        }
    };

    const loadPerfiles = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 206,
            fnOk: (resp) => {
                setPerfiles(resp.dataList);
            }
        });  
    };

    const loadTiendas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 205,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
            }
        });  
    };

    const add = () => {        

        if(tiendasSelect?.length == 0){
            MessageUtil('warning','Advertencia!', "No ha seleccionado un Área."); 
            return;
        }
        
        let IS_Repetido = false;
        let filterTienda = [];
        tiendasSelect.map((e) => {
            let Tienda = data?.TIENDAS.filter(x => x.value == e.value);
            if(Tienda.length > 0){
                filterTienda.push(Tienda[0]);
            }
            IS_Repetido = filterTienda.length > 0 ? true : false;
        });

        if(!IS_Repetido){
            setData({...data,TIENDAS: [...data.TIENDAS, ...tiendasSelect]});
        } else {           
            filterTienda.map((e) => {
                MessageUtil('warning','Advertencia!', 'La tienda "'+e.label+'" ya se encuentra agregada.'); 
            });
        }

        // {ID_USUARIO_TIENDA: null,ID_TIENDA: _Producto.CODIGO_PRODUCTO}
    }

    const loadUsuarios = () => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 208,
            params:{ ...data },
            fnOk: (resp) => {
                if(resp?.dataObject){
                    let Tiendas = JSON.parse(resp?.dataObject?.TIENDAS);
                    setData({...resp?.dataObject, TIENDAS: Tiendas});                    
                }
                else{
                    setData({...data});
                }
                setLoader(false);
            },
            fnError: () => {
                setLoader(false);
            }
        });
    };

    useEffect(() => {
        loadPerfiles();    
        loadTiendas();
        loadUsuarios();
    }, []);

    return (
        <>
        <Grid container spacing={2}>

            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                    <React.Fragment>
                        <Box>
                            <Controls.Title>Datos Generales</Controls.Title>
                            <div className='div-header-new'>
                                <div className='div-correlativo'> {(data.ID_USUARIO == "") ? 'Nro. Código autogenerado' : data?.ID_USUARIO} </div>
                                <div className='div-new-update'> { data?.ESTADO } </div>
                            </div>                                
                            <Grid container spacing={2} sx={{ paddingRight: 2}}>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                    <Controls.InputComponent type={'text'} label="Nombre de Usuario" name="NOMBRE_USUARIO" onChange={handleInputFormChange} value={data?.NOMBRE_USUARIO} error={errors.NOMBRE_USUARIO} disabled={disabled.NOMBRE_USUARIO}/>                                        
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                    <Controls.InputComponent label="Nombre de Usuario Completo" name="NOMBRE_USUARIO_COMPLETO" onChange={handleInputFormChange} value={data?.NOMBRE_USUARIO_COMPLETO} error={errors.NOMBRE_USUARIO_COMPLETO} disabled={disabled.NOMBRE_USUARIO_COMPLETO}/>                                        
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                            <Typography>ESTADO: </Typography>
                                        </Grid>
                                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                            <Switch name="ID_ESTADO" checked={data.ID_ESTADO} onChange={handleInputFormChange} error={errors.ID_ESTADO} disabled={disabled.ID_ESTADO}/>
                                        </Grid>
                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4} align="center">
                                            <Typography>{data.ID_ESTADO == true ? "  Activo" : "  Inactivo"}</Typography>
                                        </Grid>
                                    </Stack>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                    <Controls.SelectComponent label="Perfil" list={perfiles} name="ID_PERFIL" onChange={handleInputFormChange} value={data.ID_PERFIL} error={errors.ID_PERFIL} disabled={disabled.ID_PERFIL}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={8} lg={8} xl={8} xxl={8}>
                                    <Controls.InputComponent label="Ingresa la observación" name="OBSERVACION" onChange={handleInputFormChange} value={data?.OBSERVACION} disabled={disabled.OBSERVACION}/>
                                </Grid>
                            </Grid>
                        </Box>
                    </React.Fragment>
                </Paper>
            </Grid>

            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                    <React.Fragment>
                        <Box>
                            <Controls.Title>Contraseña</Controls.Title>                                                              
                            <Grid container spacing={2} sx={{ paddingRight: 2}}>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                    <Controls.InputComponent 
                                    type={showPassword ? 'text' : 'password'}
                                    label='Contraseña'
                                    name='PASSWORD'
                                    onChange={handleInputFormChange}
                                    value={data?.PASSWORD}
                                    error={errors.PASSWORD}
                                    disabled={disabled.PASSWORD}
                                    autoComplete={'new-password'}
                                    pattern={"^[0-9]+"}
                                    icon={
                                        (showPassword ? <Controls.ButtonIconComponent className={'color-gray'} title="" icon={ICON.EYE_OFF} disabled={disabled.BTN_SHOW_PASSWORD}
                                        onClick={() => {setShowPassword(!showPassword)}}/>
                                        :
                                        <Controls.ButtonIconComponent className={'color-gray'} title="" icon={ICON.EYE} disabled={disabled.BTN_SHOW_PASSWORD}
                                        onClick={() => {setShowPassword(!showPassword)}}/>)
                                    }                                   
                                    />                                        
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>                                    
                                    <Typography variant="caption" component="div">• 4 Dígitos mínimo y máximo 6</Typography>
                                    <Typography variant="caption" component="div">• Sólo números</Typography>
                                </Grid>
                            </Grid>
                        </Box>
                    </React.Fragment>
                </Paper>
            </Grid>

            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                    <React.Fragment>
                        <Box>
                            <Controls.Title>Biométrico</Controls.Title>
                            <Grid container spacing={2} sx={{ paddingRight: 2}}>
                                <Grid item xs={12} sm={6} md={2} lg={2} xl={2} xxl={2} align="center">
                                    <Paper elevation={3}> 
                                        <Fingerprint style={{fontSize: '8.5rem'}}></Fingerprint>
                                    </Paper>
                                </Grid>
                            </Grid>
                        </Box>
                    </React.Fragment>
                </Paper>
            </Grid>


            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                    <React.Fragment>
                        <Box>
                            <Controls.Title>Tiendas de Usuario</Controls.Title>
                            <Grid container spacing={2} sx={{ paddingRight: 2}}>
                                <Grid item xs={12} sm={8} md={8} lg={8} xl={8} xxl={8}>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                            <Typography>Seleccione Tiendas del Usuario: </Typography>
                                        </Grid>
                                        <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                            <Controls.SearchComponent 
                                            multiple
                                            label="Tiendas"
                                            name="ID_TIENDA"
                                            list={tiendas || []}
                                            value={tiendasSelect}
                                            onChange={(e, value) => setTiendasSelect([...value])}
                                            error={errors.TIENDAS}
                                            disabled={disabled.ID_TIENDA}
                                            />
                                        </Grid>
                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} align="center">
                                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                                <Controls.ButtonComponent title="AÑADIR" className={"button-blue"} icon={ICON.ADD} onClick={add} disabled={disabled.BTN_ANADIR}/>
                                            </Stack>
                                        </Grid>
                                    </Stack>
                                </Grid>
                            </Grid>

                            <Grid container spacing={2} sx={{ paddingTop: 2,paddingRight: 2}}>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                <TableContainer component={Paper}>
                                    <Table size="small">
                                        <TableHead className={"header-table"}>
                                            <TableRow>
                                                <TableCell align="left">TIENDAS DEL USUARIO</TableCell>
                                                <TableCell align="center"></TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {(data?.TIENDAS?.length > 0) ? data?.TIENDAS?.map((row, i) => (
                                            <TableRow key={row.value} hover>
                                            <TableCell align="left">{row.label}</TableCell>
                                            <TableCell align="center">
                                                <Controls.ButtonIconComponent className={'color-principal'} title="Eliminar" icon={ICON.DELETE} disabled={disabled.BTN_ELIMINAR_TIENDA}
                                                onClick={() =>{
                                                    data.TIENDAS.map((x,idx) => {
                                                        if ( row.value == x.value) {
                                                            data.TIENDAS.splice(idx, 1);
                                                        }
                                                    })
                                                    setData({...data,TIENDAS: [...data.TIENDAS]});
                                                }}/>
                                            </TableCell>
                                            </TableRow>
                                            )): (
                                                <TableRow>
                                                  <TableCell p={10} colSpan={2} align="center">
                                                    No hay Registros
                                                  </TableCell>
                                                </TableRow>
                                              )}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                                </Grid>

                                <Grid item xs={12} sm={6} md={8} lg={8} xl={8} xxl={8}>
                                </Grid>
                            </Grid>

                        </Box>
                    </React.Fragment>
                </Paper>
            </Grid>

        </Grid>

        <Grid container spacing={2}>
            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>                   
                    <React.Fragment>
                        <Box >
                            <Controls.AuditoriaComponent value={data}/>
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <Controls.ButtonComponent title="VOLVER" className={"button-secondary"} icon={ICON.BACK} onClick={backUrl} />
                                <Controls.ButtonComponent title="GUARDAR" className={"button-blue"} icon={ICON.SAVE} onClick={save} />
                            </Stack>
                        </Box>
                    </React.Fragment>
            </Grid>
        </Grid>
        </>
    )
});