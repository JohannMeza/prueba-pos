import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory  } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Paper, Box, Button, ButtonGroup, Card, CardActions, CardContent, CardHeader, Grid, Typography, Stack } from '@mui/material';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import {DateUtil} from '../../../../util/DateUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';
import { List_Filtros } from "../../../../constants/combosConstants";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import CssBaseline from "@mui/material/CssBaseline";
import { Global } from "@emotion/react";
import PersonIcon from '@mui/icons-material/Person';
import SquareIcon from '@mui/icons-material/Square';
import TimerOutlinedIcon from '@mui/icons-material/TimerOutlined';
import ListAltIcon from '@mui/icons-material/ListAlt';
import GroupIcon from '@mui/icons-material/Group';
import { UserUtil } from '../../../../util/UserUtil';
import { KeyNumeric } from '../../../../framework/components/keys/numeric/KeyNumeric';

export const SalonAdminPage = memo((props) => {
    const { setLoader } = useContext(Context);
    const { push } = useHistory();
    const [ form, handleInputChange, reset, setData ] = useForm({ID_TIENDA:0, DESDE: DateUtil.getFirstDate, HASTA: DateUtil.getDateFormat(0), ID_TIENDA_AREA_ALMACEN: 0, ID_ESTADO: 1});
    
    const [ ambiente, setAmbiente ] = useState(1);

    
    const [ dataTeclado, setDataTeclado ] = useState({ TEXTO_BUSQUEDA: ""}); // STATE DE INPUTS AL ESCRIBIR
    const [ nameInputFocus, setNameInputFocus ] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
    const [ openTeclado, setOpenTeclado ] = useState(false);

    const [ listPisos, setListPisos ] = useState([]);
    const [ listAmbientes, setListAmbientes ] = useState([]);
    const [ piso, setPiso ] = useState(null);

    const { window } = props;
    const [open, setOpen] = useState(false);

    const toggleDrawer = (newOpen) => () => {
        setOpen(newOpen);
        if(newOpen){
            loadPisosByTienda();
        }
    };

    const container = window !== undefined ? () => window().document.body : undefined;

    const tabHandleChange = ({target}) => {
        const { value } = target;
        setPiso(value);   
        loadAmbientesByPiso(value);
    }

    const loadPisosByTienda = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 315,
            params: {ID_TIENDA: 3},
            fnOk: (resp) => {
                setListPisos(resp.dataList)
            }
        });  
    }

    const loadAmbientesByPiso = (ID_PISO) => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 316,
            params: { ID_PISO },
            fnOk: (resp) => {
                setListAmbientes(resp.dataList)
                setLoader(false);
            }
        });  
    }

    const nuevoPedido = () => {
        push(`/pos/salon/nuevo-pedido`);
    };

    // useEffect(() => {
    //     loadPisosByTienda();
    // }, [])

    const headerBar = 
    <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
        <Box sx={{ width: '58px', height: '40px', borderRadius: '10px', textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "white", color: '#00011F'}} onClick={toggleDrawer(false)}>  { ICON.BACK } </Box> 
        <Box>  CERRAR MESAS </Box>
    </Stack>;

    const footerBar = 
    <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row">
        <Box sx={{width: '85%'}}>
            <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" sx={{p:1, overflowX: 'auto'}}>
                <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center', cursor: 'pointer'}}> <Typography sx={{marginTop: '5px'}}> OPCION 1 </Typography> </Box> 
                <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center', cursor: 'pointer'}}> <Typography sx={{marginTop: '5px'}}> OPCION 2 </Typography> </Box>
                <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center', cursor: 'pointer'}}> <Typography sx={{marginTop: '5px'}}> OPCION 3 </Typography> </Box>
                <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center', cursor: 'pointer'}}> <Typography sx={{marginTop: '5px'}}> OPCION 4 </Typography> </Box>
            </Stack>
        </Box>
        <Box sx={{width: '15%'}}>
            <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" sx={{p:1}}>
                <Box sx={{width: '155px', height: '35px', border: 1, backgroundColor: 'white', color: '#00011F', textAlign: 'center', alignItems: 'center', cursor: 'pointer'}} onClick={nuevoPedido}> 
                    <Typography sx={{marginTop: '5px'}}> NUEVO PEDIDO </Typography> 
                </Box>
            </Stack>
        </Box>
    </Stack>;


    return (
        <IndexLayout headerBar={(open) && headerBar} footerBar={(!open) && footerBar}>
            <Box sx={{mt: -3}}>
                <CssBaseline />
                <Global styles={{ ".MuiDrawer-root > .MuiPaper-root": { height: "100%",  overflow: "visible" } }} />
                <Box sx={{ textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "#00497E", color: 'white', height: '50px' }}>
                    <Box onClick={toggleDrawer(true)}> Abrir Mesas { ICON.FORK } </Box>
                </Box>
                <Box sx={{textAlign: "center", pt: 1, backgroundColor: "#00497E", marginLeft: "15.85%", marginRight: "15.85%", borderRadius: "0px 0px 15px 15px", color: 'white', height: '50px', '&:hover': { cursor: 'pointer' } }} >
                    <Box onClick={toggleDrawer(true)}> { ICON.KEY_DOWN_DOUBLE } </Box>
                </Box>
                <br/>
                <Grid container spacing={2} >
                    <Grid item xs={12} >
                        <Box>
                            <Grid container spacing={1}>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>    
                                    MESAS
                                </Grid>                                                      
                                <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
                                    <Controls.SelectComponent className="css-bg-white" label="" list={List_Filtros.Vitrina} name="ID_TIPO_ORDEN" primaryItem="ORDENAR POR..." onChange={handleInputChange} value={form.ID_TIPO_ORDEN}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={5} lg={4} xl={4} xxl={4}>
                                    <Controls.InputSearchComponent label="Ingresa Mesa o N° de cuenta" name="TEXTO_BUSQUEDA" onChange={handleInputChange} value={form.TEXTO_BUSQUEDA} icon={ICON.SEARCH}/>
                                </Grid>
                            </Grid>
                        </Box>
                    </Grid>
                </Grid>
                <br/>
                <Grid container spacing={2} sx={{overflowX: 'auto', height: '470px'}}>
                    <Grid item xs={12} sx={{ width: '100%', p: 1}}>
                        <Stack direction="row" spacing={1} alignContent="center" alignItems="center">
                            <Box sx={{ width: '100%', pl: 3, pr: 3}}>
                                <Box sx={{width: '5%', height: '72px', top: '23px', float: 'left', borderRadius: '15px 0px 0px 15px', border: 1, borderColor: '#C4C4C4', textAlign: 'center', alignItems: 'center'}}>
                                    <Stack spacing={2} justifyContent="center" alignItems="center" direction="row" sx={{marginTop: '20px'}}>
                                        000
                                    </Stack>
                                </Box>
                                <Box sx={{width: '95%', height: '72px', float: 'right', color: '#070942', borderRadius: '0px 15px 15px 0px', borderTop: 1, borderBottom: 1, borderRight: 1, borderLeft: 0, borderColor: '#C4C4C4'}}>
                                    <Grid container spacing={2} sx={{p: 2}}>
                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                Nº 00000000000
                                            </Stack>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <PersonIcon sx={{fontSize: '16px', color: '#070942'}}/> Camarero Name
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <TimerOutlinedIcon sx={{fontSize: '16px', color: '#070942'}}/> 0h 00 min
                                            </Stack>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <ListAltIcon sx={{fontSize: '16px', color: '#070942'}}/> 00 productos
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <GroupIcon sx={{fontSize: '16px', color: '#070942'}}/> 000
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px', marginTop: '5px'}}>
                                            <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
                                                S/ 000.00
                                            </Stack>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Box>
                        </Stack>
                    </Grid>
                    <Grid item xs={12} sx={{ width: '100%', p: 1}}>
                        <Stack direction="row" spacing={1} alignContent="center" alignItems="center">
                            <Box sx={{ width: '100%', pl: 3, pr: 3}}>
                                <Box sx={{width: '5%', height: '72px', top: '23px', float: 'left', borderRadius: '15px 0px 0px 15px', border: 1, borderColor: '#C4C4C4', textAlign: 'center', alignItems: 'center'}}>
                                    <Stack spacing={2} justifyContent="center" alignItems="center" direction="row" sx={{marginTop: '20px'}}>
                                        000
                                    </Stack>
                                </Box>
                                <Box sx={{width: '95%', height: '72px', float: 'right', color: '#070942', borderRadius: '0px 15px 15px 0px', borderTop: 1, borderBottom: 1, borderRight: 1, borderLeft: 0, borderColor: '#C4C4C4'}}>
                                    <Grid container spacing={2} sx={{p: 2}}>
                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                Nº 00000000000
                                            </Stack>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <PersonIcon sx={{fontSize: '16px', color: '#070942'}}/> Camarero Name
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <TimerOutlinedIcon sx={{fontSize: '16px', color: '#070942'}}/> 0h 00 min
                                            </Stack>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <ListAltIcon sx={{fontSize: '16px', color: '#070942'}}/> 00 productos
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <GroupIcon sx={{fontSize: '16px', color: '#070942'}}/> 000
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px', marginTop: '5px'}}>
                                            <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
                                                S/ 000.00
                                            </Stack>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Box>
                        </Stack>
                    </Grid>
                    <Grid item xs={12} sx={{ width: '100%', p: 1}}>
                        <Stack direction="row" spacing={1} alignContent="center" alignItems="center">
                            <Box sx={{ width: '100%', pl: 3, pr: 3}}>
                                <Box sx={{width: '5%', height: '72px', top: '23px', float: 'left', borderRadius: '15px 0px 0px 15px', border: 1, borderColor: '#C4C4C4', textAlign: 'center', alignItems: 'center'}}>
                                    <Stack spacing={2} justifyContent="center" alignItems="center" direction="row" sx={{marginTop: '20px'}}>
                                        000
                                    </Stack>
                                </Box>
                                <Box sx={{width: '95%', height: '72px', float: 'right', color: '#070942', borderRadius: '0px 15px 15px 0px', borderTop: 1, borderBottom: 1, borderRight: 1, borderLeft: 0, borderColor: '#C4C4C4'}}>
                                    <Grid container spacing={2} sx={{p: 2}}>
                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                Nº 00000000000
                                            </Stack>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <PersonIcon sx={{fontSize: '16px', color: '#070942'}}/> Camarero Name
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <TimerOutlinedIcon sx={{fontSize: '16px', color: '#070942'}}/> 0h 00 min
                                            </Stack>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <ListAltIcon sx={{fontSize: '16px', color: '#070942'}}/> 00 productos
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <GroupIcon sx={{fontSize: '16px', color: '#070942'}}/> 000
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px', marginTop: '5px'}}>
                                            <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
                                                S/ 000.00
                                            </Stack>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Box>
                        </Stack>
                    </Grid>
                    <Grid item xs={12} sx={{ width: '100%', p: 1}}>
                        <Stack direction="row" spacing={1} alignContent="center" alignItems="center">
                            <Box sx={{ width: '100%', pl: 3, pr: 3}}>
                                <Box sx={{width: '5%', height: '72px', top: '23px', float: 'left', borderRadius: '15px 0px 0px 15px', border: 1, borderColor: '#C4C4C4', textAlign: 'center', alignItems: 'center'}}>
                                    <Stack spacing={2} justifyContent="center" alignItems="center" direction="row" sx={{marginTop: '20px'}}>
                                        000
                                    </Stack>
                                </Box>
                                <Box sx={{width: '95%', height: '72px', float: 'right', color: '#070942', borderRadius: '0px 15px 15px 0px', borderTop: 1, borderBottom: 1, borderRight: 1, borderLeft: 0, borderColor: '#C4C4C4'}}>
                                    <Grid container spacing={2} sx={{p: 2}}>
                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                Nº 00000000000
                                            </Stack>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <PersonIcon sx={{fontSize: '16px', color: '#070942'}}/> Camarero Name
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <TimerOutlinedIcon sx={{fontSize: '16px', color: '#070942'}}/> 0h 00 min
                                            </Stack>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <ListAltIcon sx={{fontSize: '16px', color: '#070942'}}/> 00 productos
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <GroupIcon sx={{fontSize: '16px', color: '#070942'}}/> 000
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px', marginTop: '5px'}}>
                                            <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
                                                S/ 000.00
                                            </Stack>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Box>
                        </Stack>
                    </Grid>
                    <Grid item xs={12} sx={{ width: '100%', p: 1}}>
                        <Stack direction="row" spacing={1} alignContent="center" alignItems="center">
                            <Box sx={{ width: '100%', pl: 3, pr: 3}}>
                                <Box sx={{width: '5%', height: '72px', top: '23px', float: 'left', borderRadius: '15px 0px 0px 15px', border: 1, borderColor: '#C4C4C4', textAlign: 'center', alignItems: 'center'}}>
                                    <Stack spacing={2} justifyContent="center" alignItems="center" direction="row" sx={{marginTop: '20px'}}>
                                        000
                                    </Stack>
                                </Box>
                                <Box sx={{width: '95%', height: '72px', float: 'right', color: '#070942', borderRadius: '0px 15px 15px 0px', borderTop: 1, borderBottom: 1, borderRight: 1, borderLeft: 0, borderColor: '#C4C4C4'}}>
                                    <Grid container spacing={2} sx={{p: 2}}>
                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                Nº 00000000000
                                            </Stack>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <PersonIcon sx={{fontSize: '16px', color: '#070942'}}/> Camarero Name
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <TimerOutlinedIcon sx={{fontSize: '16px', color: '#070942'}}/> 0h 00 min
                                            </Stack>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <ListAltIcon sx={{fontSize: '16px', color: '#070942'}}/> 00 productos
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <GroupIcon sx={{fontSize: '16px', color: '#070942'}}/> 000
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px', marginTop: '5px'}}>
                                            <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
                                                S/ 000.00
                                            </Stack>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Box>
                        </Stack>
                    </Grid>
                    <Grid item xs={12} sx={{ width: '100%', p: 1}}>
                        <Stack direction="row" spacing={1} alignContent="center" alignItems="center">
                            <Box sx={{ width: '100%', pl: 3, pr: 3}}>
                                <Box sx={{width: '5%', height: '72px', top: '23px', float: 'left', borderRadius: '15px 0px 0px 15px', border: 1, borderColor: '#C4C4C4', textAlign: 'center', alignItems: 'center'}}>
                                    <Stack spacing={2} justifyContent="center" alignItems="center" direction="row" sx={{marginTop: '20px'}}>
                                        000
                                    </Stack>
                                </Box>
                                <Box sx={{width: '95%', height: '72px', float: 'right', color: '#070942', borderRadius: '0px 15px 15px 0px', borderTop: 1, borderBottom: 1, borderRight: 1, borderLeft: 0, borderColor: '#C4C4C4'}}>
                                    <Grid container spacing={2} sx={{p: 2}}>
                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                Nº 00000000000
                                            </Stack>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <PersonIcon sx={{fontSize: '16px', color: '#070942'}}/> Camarero Name
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <TimerOutlinedIcon sx={{fontSize: '16px', color: '#070942'}}/> 0h 00 min
                                            </Stack>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <ListAltIcon sx={{fontSize: '16px', color: '#070942'}}/> 00 productos
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <GroupIcon sx={{fontSize: '16px', color: '#070942'}}/> 000
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px', marginTop: '5px'}}>
                                            <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
                                                S/ 000.00
                                            </Stack>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Box>
                        </Stack>
                    </Grid>
                    <Grid item xs={12} sx={{ width: '100%', p: 1}}>
                        <Stack direction="row" spacing={1} alignContent="center" alignItems="center">
                            <Box sx={{ width: '100%', pl: 3, pr: 3}}>
                                <Box sx={{width: '5%', height: '72px', top: '23px', float: 'left', borderRadius: '15px 0px 0px 15px', border: 1, borderColor: '#C4C4C4', textAlign: 'center', alignItems: 'center'}}>
                                    <Stack spacing={2} justifyContent="center" alignItems="center" direction="row" sx={{marginTop: '20px'}}>
                                        000
                                    </Stack>
                                </Box>
                                <Box sx={{width: '95%', height: '72px', float: 'right', color: '#070942', borderRadius: '0px 15px 15px 0px', borderTop: 1, borderBottom: 1, borderRight: 1, borderLeft: 0, borderColor: '#C4C4C4'}}>
                                    <Grid container spacing={2} sx={{p: 2}}>
                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                Nº 00000000000
                                            </Stack>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <PersonIcon sx={{fontSize: '16px', color: '#070942'}}/> Camarero Name
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <TimerOutlinedIcon sx={{fontSize: '16px', color: '#070942'}}/> 0h 00 min
                                            </Stack>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <ListAltIcon sx={{fontSize: '16px', color: '#070942'}}/> 00 productos
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px'}}>
                                            <Stack spacing={2} justifyContent="flex-start" alignItems="center" direction="row">
                                                <GroupIcon sx={{fontSize: '16px', color: '#070942'}}/> 000
                                            </Stack>
                                        </Grid>

                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} sx={{paddingLeft: '5px', marginTop: '5px'}}>
                                            <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
                                                S/ 000.00
                                            </Stack>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Box>
                        </Stack>
                    </Grid>
                </Grid>

                <SwipeableDrawer
                    container={container}
                    anchor="bottom"
                    open={open}
                    onClose={toggleDrawer(false)}
                    onOpen={toggleDrawer(true)}
                    disableSwipeToOpen={false}
                    disableDiscovery={true}
                    ModalProps={{
                        keepMounted: true,
                        hideBackdrop: false
                    }}
                    sx={{ml: 2, mr: 2}}
                >
                    <Box sx={{ width: "100%", mt: 7, pl: 1, pr: 1 }}>
                        <Grid container spacing={2} >
                            <Grid item xs={12} >
                                <Box>
                                    <Grid container spacing={1}>
                                        <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6} >    
                                            <ButtonGroup variant="outlined" sx={{ width: '100%', textAlign: 'center'}}>
                                                {
                                                    (listPisos?.length > 0) &&
                                                    listPisos?.map((x,i) => (
                                                        <Controls.ButtonComponent key={UserUtil.getKey()} value={x.ID_PISO} title={x.NOMBRE || ''} className={ piso == x.ID_PISO ? "button-principal" : "button-secondary"} size={"medium"} sx={{ width: '100%'}} onClick={tabHandleChange}/>
                                                    ))
                                                }
                                            </ButtonGroup>
                                        </Grid>      
                                    </Grid>
                                </Box>
                            </Grid>
                        </Grid>
                        <br/>
                        <Grid container spacing={1}>
                            <Box key={UserUtil.getKey()} sx={{ width: '100%',height: '460px', ml: 1, overflowX: 'auto', border: 1, borderColor: '#C4C4C4', borderRadius: '15px 15px 15px 15px', textAlign: 'center', alignItems: 'center', p: 1 }}>
                                {
                                    ( listAmbientes?.length > 0 ) &&
                                    listAmbientes?.map((x, i) => (
                                        <Grid key={UserUtil.getKey()} item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                            <Box key={UserUtil.newId()} sx={{ height: '40px', border: 1, borderColor: '#C4C4C4', borderRadius: '15px 15px 0px 0px', textAlign: 'center', alignItems: 'center', p: 1 }}>
                                                { x.NOMBRE }
                                            </Box>
                                            <Box key={UserUtil.newId()} sx={{ height: '400px', border: 1, borderColor: '#C4C4C4', borderRadius: '0px 0px 15px 15px', textAlign: 'center', alignItems: 'center', p: 1, overflow: 'auto' }}>
                                                <Grid container spacing={2}>
                                                    {
                                                        (JSON.parse(x?.MESAS).length > 0) &&
                                                        JSON.parse(x?.MESAS).map((m) => (
                                                            <Grid key={UserUtil.getKey()} item xs={12} sm={6} md={3} lg={3} xl={3} xxl={3}>
                                                                <Box key={UserUtil.newId()} sx={{ width: '100px', height: '60px', border: 1, borderColor: '#C4C4C4', borderRadius: '10px 10px 10px 10px', textAlign: 'center', alignItems: 'center', p: 1 }} onClick={ () => setOpenTeclado(true)}>
                                                                    <Box key={UserUtil.newId()} sx={{fontSize: '18px', textAlign: 'center', alignItems: 'center', fontWeight: '500', fontStyle: 'bold', color: '#070942'}}>
                                                                        {m.NOMBRE}
                                                                    </Box>
                                                                    <Box key={UserUtil.newId()} sx={{fontSize: '12px', textAlign: 'center', alignItems: 'center', color: '#333333'}}>
                                                                        <Stack spacing={1} justifyContent="center" alignItems="center" direction="row">
                                                                            <PersonIcon sx={{fontSize: '12px', color: '#333333'}}/> {m.CANTIDAD}
                                                                        </Stack>
                                                                    </Box>
                                                                </Box>
                                                            </Grid>
                                                        ))
                                                    }
                                                </Grid>
                                            </Box>
                                        </Grid>
                                    ))
                                }
                            </Box>
                            
                        </Grid>
                        <br/>
                        <Box sx={{fontSize: '12px', textAlign: 'center', alignItems: 'center'}}>
                            <Stack spacing={1} justifyContent="center" alignItems="center" direction="row">
                                <SquareIcon size="small" sx={{ color: '#F5F5F5' }}/> Mesa Disponible
                                <SquareIcon size="small" sx={{ color: '#070942' }}/> Mesa Ocupada
                                <SquareIcon size="small" sx={{ color: '#333333' }}/> Mesa Bloqueada
                            </Stack>
                        </Box>
                    </Box>
                    

                    <Box sx={{ width: "100%", position: "fixed", bottom: "0" }} >
                        <Box sx={{ textAlign: "center", backgroundColor: "#00497E", marginLeft: "15.85%", marginRight: "15.85%", borderRadius: "15px 15px 0px 0px", color: 'white', height: '50px', '&:hover': { cursor: 'pointer' }  }} >
                            <Box onClick={toggleDrawer(false)}> { ICON.KEY_UP_DOUBLE } </Box>
                        </Box>
                        <Box sx={{ textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "#00497E", color: 'white', height: '50px' }}>
                            <Box onClick={toggleDrawer(false)}> Cerrar Mesas { ICON.FORK }</Box>
                        </Box>
                    </Box>
                </SwipeableDrawer>
            </Box>

            <ModalElegirMesa handleOpen={openTeclado} handleClose={() => setOpenTeclado(false)} />
        </IndexLayout>
    );
});

const ModalElegirMesa = ({handleOpen, handleClose, params}) => {
    const [ data, setData ] = useState({ID_CANAL_VENTA: 0, CANTIDAD: 0});
    const [ canalVenta, setCanalVenta ] = useState([]);

    const loadCanalVenta = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 117,
            fnOk: (resp) => {
                setCanalVenta(resp.dataList)
            }
        });  
    }

    const handleEnter = () => {
        console.log(data);
    }

    useEffect(() => {
        loadCanalVenta();
    }, [])

    return (
        <Controls.ModalComponent maxWidth="xs" title="Elegiste la Mesa" handleOpen={handleOpen} handleClose={handleClose}>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box>
                        <Grid container spacing={1}>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>    
                                Selecciona Canal de Venta
                            </Grid>                                                      
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Controls.SelectComponent sx={{textAlign: 'center', alignItems: 'center'}} className="css-bg-white" label="" list={canalVenta} name="ID_CANAL_VENTA" onChange={({target}) => setData({...data, ID_CANAL_VENTA: target.value})} value={data.ID_CANAL_VENTA}/>
                            </Grid>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>    
                                <Stack spacing={1} justifyContent="center" alignItems="center" direction="row">
                                    <GroupIcon size="small" /> ¿Cuántos clientes son?
                                </Stack>
                            </Grid> 
                        </Grid>
                    </Box>
                    <Box>
                        <KeyNumeric value={data.CANTIDAD} onChange={(value) => setData({...data, CANTIDAD: value})} onEnter={handleEnter}/>
                    </Box>
                </Grid>
            </Grid>
            
        </Controls.ModalComponent>
        
    )
}
