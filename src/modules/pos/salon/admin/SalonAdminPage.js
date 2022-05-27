import React, { useEffect, useState, useContext, memo } from 'react';
import './Salon.css';
import { useHistory  } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Paper, Box, Button, ButtonGroup, Card, CardActions, CardContent, CardHeader, Grid, Typography, Stack } from '@mui/material';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import {DateUtil} from '../../../../util/DateUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';
import { List_Filtros } from "../../../../constants/combosConstants";
import { createTheme, ThemeProvider, styled } from '@mui/material/styles';
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import CssBaseline from "@mui/material/CssBaseline";
import { Global } from "@emotion/react";
import PersonIcon from '@mui/icons-material/Person';
import SquareIcon from '@mui/icons-material/Square';
import { UserUtil } from '../../../../util/UserUtil';

export const SalonAdminPage = memo((props) => {
    const { setLoader } = useContext(Context);
    const [ form, handleInputChange, reset, setData ] = useForm({ID_TIENDA:0, DESDE: DateUtil.getFirstDate, HASTA: DateUtil.getDateFormat(0), ID_TIENDA_AREA_ALMACEN: 0, ID_ESTADO: 1});
    
    const [ ambiente, setAmbiente ] = useState(1);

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

    // useEffect(() => {
    //     loadPisosByTienda();
    // }, [])
    

    return (
        <IndexLayout>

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

                <SwipeableDrawer
                    container={container}
                    anchor="bottom"
                    open={open}
                    onClose={toggleDrawer(false)}
                    onOpen={toggleDrawer(true)}
                    disableSwipeToOpen={false}
                    ModalProps={{
                        keepMounted: false,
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
                                                                <Box key={UserUtil.newId()} sx={{ width: '100px', height: '60px', border: 1, borderColor: '#C4C4C4', borderRadius: '10px 10px 10px 10px', textAlign: 'center', alignItems: 'center', p: 1 }}>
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
        </IndexLayout>
    );
});
