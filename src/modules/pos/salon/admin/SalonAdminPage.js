import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory  } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Box, ButtonGroup, Grid, Typography, Stack, TableRow, TableCell, Card, Chip } from '@mui/material';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { DateUtil } from '../../../../util/DateUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';
import { List_Filtros } from "../../../../constants/combosConstants";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import CssBaseline from "@mui/material/CssBaseline";
import { Global } from "@emotion/react";
import PersonIcon from '@mui/icons-material/Person';
import SquareIcon from '@mui/icons-material/Square';
import GroupIcon from '@mui/icons-material/Group';
import { UserUtil } from '../../../../util/UserUtil';
import { KeyNumeric } from '../../../../framework/components/keys/numeric/KeyNumeric';
import CardPedidoComponent from "../../../../framework/components/form/card/CardPedidoComponent";

export const SalonAdminPage = memo((props) => {
    const { setLoader } = useContext(Context);
    const { push } = useHistory();
    const [ form, handleInputChange, reset, setData ] = useForm({ID_TIENDA:0, DESDE: DateUtil.getFirstDate, HASTA: DateUtil.getDateFormat(0), ID_TIENDA_AREA_ALMACEN: 0, ID_ESTADO: 1});
    
    const [ mesaSelect, setMesaSelect ] = useState({});
    const [ openTeclado, setOpenTeclado ] = useState(false);

    const [ listPisos, setListPisos ] = useState([]);
    const [ listAmbientes, setListAmbientes ] = useState([]);
    const [ piso, setPiso ] = useState(null);
    const [ listAsignacionMesas, setListAsignacionMesas ] = useState([]);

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

    const loadAsignacionMesas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 349,
            fnOk: (resp) => {
                setListAsignacionMesas(resp.dataList || [])
            }
        });  
    }

    const addMesa = (obj) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 348,
            params: {...obj},
            fnOk: (resp) => {
                loadAsignacionMesas();
                setOpen(false);
                setOpenTeclado(false);
            }
        });  
    }

    const nuevoPedido = () => {
        push(`/pos/salon/nuevo-pedido`);
    };

    const asignarMesa = (param) => {
        setOpenTeclado(true);
        setMesaSelect(param)
    }

    useEffect(() => {
        loadAsignacionMesas();
    }, [])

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
        <IndexLayout headerBar={(open) && headerBar} footerBar={(listAsignacionMesas.length > 0) && (!open) && footerBar}>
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
                <Grid container justifyContent="center" sx={{ padding: "5px", gap: "25px", maxHeight: "520px", overflow: "auto" }} className="scrollbar-box">
                    {
                        (listAsignacionMesas.length > 0) &&
                        listAsignacionMesas.map((x,i) => (
                        <Grid item xs={12} key={i} sx={{ height: '90px', borderRadius: "15px", boxShadow: "0 4px 4px 0 rgba(0,0,0,.25)", border: "1px solid #ccc" }}>
                            <Grid container className="color-principal">
                                <Grid item xs={6}>
                                    <Grid container>
                                    <Grid item xs={2} sx={{ display: "flex", justifyContent: "center", alignItems: "center", borderRight: "1px solid #ccc" }}>{[i+1]}</Grid>
                                    <Grid item xs={8} sx={{ padding: "10px" }}>
                                        <Box className="color-principal">{x.CORRELATIVO}</Box>
                                        <Box className="color-principal" sx={{ display: "flex", alignItems: "center", gap: "5px" }}>{ICON.PERSON}{x.CAMARERO}</Box>
                                    </Grid>
                                    <Grid item xs={2} sx={{ padding: "10px" }}>
                                        {/* <Controls.ButtonIconComponent icon={ICON.EDIT} title="Editar" onClick={() => setOpenModalCamareros(true)} /> */}
                                    </Grid>
                                    </Grid> 
                                </Grid> 
                
                                <Grid item xs={6}>
                                    <Grid container>
                                    <Grid item xs={5} sx={{ padding: "10px" }}>
                                        <Box className="color-principal" sx={{ display: "flex", alignItems: "center", gap: "5px" }}>{ICON.TIMER_OUTLINE} {x.HORA}h {x.MINUTOS} min</Box>
                                        <Box className="color-principal" sx={{ display: "flex", alignItems: "center", gap: "5px" }}>{ICON.PERSON}{x.CANTIDAD_PRODUCTOS}</Box>
                                    </Grid>
                                    <Grid item xs={3} sx={{ display: "flex", padding: "10px", alignItems: "center" }}>
                                        <Box className="color-principal" sx={{ display: "flex", alignItems: "center", gap: "5px" }}>{ICON.PERSON}{x.CANTIDAD_CLIENTES}</Box>
                                    </Grid>
                                    <Grid item xs={4} sx={{ display: "flex", padding: "10px", alignItems: "center" }}>
                                        <Box className="color-principal"> S/ {x.TOTAL}</Box>
                                    </Grid>
                                    </Grid> 
                                </Grid> 
                            </Grid>
                        </Grid>
                        ))
                    }
                    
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
                                                                <Box key={UserUtil.newId()} sx={{ width: '100px', height: '60px', border: 1, borderColor: '#C4C4C4', borderRadius: '10px 10px 10px 10px', textAlign: 'center', alignItems: 'center', p: 1 }} onClick={ () => asignarMesa(m)}>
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

            <ModalElegirMesa handleOpen={openTeclado} handleClose={() => setOpenTeclado(false)} params={mesaSelect} addMesa={e => addMesa(e)}/>
        </IndexLayout>
    );
});

const ModalElegirMesa = ({handleOpen, handleClose, params, addMesa}) => {
    const [ data, setData ] = useState({ID_CANAL_VENTA: 0, CANTIDAD_CLIENTES: 0});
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
        if(addMesa){
            addMesa({...data, ID_MESA: params.ID_MESA})
        }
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
                        <KeyNumeric value={data.CANTIDAD_CLIENTES} onChange={(value) => setData({...data, CANTIDAD_CLIENTES: value})} onEnter={handleEnter}/>
                    </Box>
                </Grid>
            </Grid>
            
        </Controls.ModalComponent>
        
    )
}


const TableListaPedidos = ({ data }) => {
    const { push } = useHistory();

    const dirigirPedidos = (id) => {
        push(`/pos/delivery/delivery-toma-pedido/${id}`);
    }

    return (
        <Box sx={{ width: '100%', overflow: "auto", height: "520px" }} className="scrollbar-box">
        {(data?.length > 0) ? data.map((row,i) => (
            <Box sx={{ padding: "5px",paddingBottom: 1}} key={i} onClick={() => dirigirPedidos(row.ID_PEDIDO)}>
                <CardPedido idx={i} row={row}/>
            </Box>                                       
        )) : (
            <TableRow>
                <TableCell p={10} colSpan={12} align="center">
                No existen resultados en la búsqueda realizada
                </TableCell>
            </TableRow>
            )}
        </Box>
    )
}

const CardPedido = memo(({idx,row}) => {
    
    return (
        <Card key={`${row?.ID}_${idx}`} sx={{display: "flex", flexDirection: "column", borderRadius: '0.9rem'}} elevation={6}> 
            <Grid container spacing={2} sx={{paddingBottom: 0, paddingTop: 0}}>
                <Grid item xs={1} sm={1} md={1} lg={1} xl={1} xxl={1} 
                    alignSelf="center" 
                    textAlign="center" 
                    sx={{ paddingTop:6, paddingBottom:4, marginBottom:'-2rem'}}
                    className={(row.ID_ESTADO == 2 ? 'card-azul' : row.ID_ESTADO == 3 ? 'card-gray' : row.ID_ESTADO == 8 ? 'card-anaranjado' : '')}>        
                    <Typography           
                        sx={{
                            height:'100%', 
                            borderTopLeftRadius: '0.9rem',
                            borderBottomLeftRadius: '0.9rem'
                        }}
                        variant="subtitle2" 
                        gutterBottom  
                        component="div">
                        {idx + 1}
                    </Typography>          
                </Grid>
                <Grid item xs={12} sm={6} md={11} lg={11} xl={11} xxl={11} sx={{borderLeft: '1px solid gray'}}>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Grid container spacing={2} sx={{ paddingRight: 2, paddingTop: 0.5}}>
            
                            <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                <Stack direction="column" spacing={0.5} alignItems="left" justifyContent="left">
                                    <Typography variant="subtitle2" gutterBottom  component="div">{row.CORRELATIVO}</Typography>
                                    <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="left" sx={{color:'gray'}}>
                                        {ICON.PERSON}
                                        <Typography variant="subtitle2" gutterBottom  component="div">{row.COLABORADOR}</Typography>
                                    </Stack>
                                </Stack>
                            </Grid>
            
                            <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                <Stack direction="column" spacing={0.5} alignItems="left" justifyContent="left">
                                    <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="left">
                                        {ICON.TIMER_OUTLINE}
                                        <Typography variant="subtitle2" gutterBottom  component="div">{row.TIEMPO}</Typography>
                                    </Stack>
                                    <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="left">
                                        {ICON.ASSIGNMENT}
                                        <Typography variant="subtitle2" gutterBottom  component="div">{row.CANTIDAD_PRODUCTO}</Typography>
                                    </Stack>
                                </Stack>
                            </Grid>
            
                            <Grid item xs={1} sm={1} md={1} lg={1} xl={1} xxl={1}>
                                <Stack direction="column" spacing={0.5} alignItems="left" justifyContent="left">
                                    <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="left">
                                        {ICON.GROUP}
                                        <Typography variant="subtitle2" gutterBottom  component="div">{row.COMENSALES}</Typography>
                                    </Stack>
                                </Stack>
                            </Grid>
            
                            <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                {(row.ID_ESTADO == 4)? 
                                (
                                <Stack direction="column" spacing={0.5} alignItems="left" justifyContent="left">
                                    <Chip label="FP: DD/MM/AA HH:MM MM" color="primary" variant="outlined" size="small"/>
                                    <Chip label="FE: DD/MM/AA HH:MM MM" color="warning" variant="outlined" size="small"/>                  
                                </Stack>
                                )
                                : null
                                }
                            </Grid>
            
                            <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2} alignSelf="center">
                                <Stack direction="row" spacing={0.5}>
                                    <Typography variant="subtitle2" gutterBottom  component="div">{row.MONTO}</Typography>                  
                                </Stack>
                            </Grid>
            
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>
        </Card> 
    );
});