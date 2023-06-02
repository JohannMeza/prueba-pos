import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory  } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Box, ButtonGroup, Grid, Typography, Stack, TableRow, TableCell, Card, Chip, Table, TableHead } from '@mui/material';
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
import { MessageUtil } from '../../../../util/MessageUtil';
import { FooterComponent } from './FooterComponent';
import useAdminContext from '../../../../hooks/useAdminContext';
import { frontPath } from '../../../../constants/path';

export const SalonAdminPage = memo((props) => {
    const { setLoader } = useContext(Context);
    const { push } = useHistory();
    const [ form, handleInputChange, reset, setData ] = useForm({ ID_TIPO_LISTADO:2, ID_TIPO_FILTRO: 1, DESCRIPCION: '', TEXTO_BUSQUEDA: '', NUMERO_CUENTA: '', ID_TIPO_ORDEN: 1});
    const [ mesaSelect, setMesaSelect ] = useState({});
    const [ openTeclado, setOpenTeclado ] = useState(false);
    const [ openModal, setOpenModal ] = useState(null); // modal
    const [ typeTecladoNumerico, setTypeTecladoNumerico ] = useState("number"); // typo de teclado numerico o decimal
    const [ nameInputNumeric, setNameInputNumeric ] = useState(null); // name del input

    const [ listPisos, setListPisos ] = useState([]);
    const [ listAmbientes, setListAmbientes ] = useState([]);
    const [ piso, setPiso ] = useState(null);
    // const [ listAsignacionMesas, setListAsignacionMesas ] = useState([]);

    const [ pedido, setPedidos] = useState([]);
    const { window } = props;
    const [ open, setOpen ] = useState(false);
    const [ totalPedido, setTotalPedidos ] = useState(0);

    const { dataLocalContext, setDataLocalContext } = useAdminContext();
    const [pedidosSelectPadre, setPedidosSelectPadre] = useState([])

    const estacion = JSON.parse(localStorage.getItem("Estacion") || '{}');
    const toggleDrawer = (newOpen) => {
        setOpen(newOpen);

        if (!newOpen) {
            setDataLocalContext({
                ...dataLocalContext,
                ABRIR_MESAS: false
            })
        }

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

    const changeTipoListado = (ID_TIPO_LISTADO) => {
        setData({...form, ID_TIPO_LISTADO: ID_TIPO_LISTADO});
    }; 

    const loadPisosByTienda = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 315,
            fnOk: (resp) => {
                // console.log('list',resp?.dataList)
                setListPisos(resp?.dataList || [])
                setPiso(resp?.dataList[0]?.ID_PISO || 0)
                loadAmbientesByPiso(resp?.dataList[0]?.ID_PISO || 0)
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

    // const loadAsignacionMesas = () => {
    //     LoadUtil.loadByQueryId({
    //         url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
    //         queryId: 349,
    //         fnOk: (resp) => {
    //             setListAsignacionMesas(resp.dataList || [])
    //         }
    //     });  
    // }

    const addMesa = (obj) => {
        if (!estacion.ID_ESTACION || typeof estacion === "string") return alert("No hay estacion")
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 348,
            params: {
                ...obj, 
                ID_TIENDA: estacion.ID_TIENDA, 
                ID_ESTACION: estacion.ID_ESTACION,
                ID_CANAL_VENTA: estacion.ID_CANAL_VENTA
            },
            fnOk: (resp) => {
                searchPedidos();
                setOpen(false);
                setOpenTeclado(false);
            }
        });  
    }

    const searchPedidos = () => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 407,
            params: { ...form, ID_TIENDA: estacion.ID_TIENDA },
            fnOk: (resp) => {                
                setPedidos(resp.dataList);
                setTotalPedidos(resp.dataList ? resp.dataList.length : 0)
                setLoader(false);
            }
        });
    };

    const asignarMesa = (param) => {
        if(!param.ESTADO){
            setOpenTeclado(true);
            setMesaSelect(param)
        }
    }

    const handleOpenModal = (value, type) => {
        setNameInputNumeric(value); // name del input
        setOpenModal(true); // modal true o false
        setTypeTecladoNumerico(type); // tipo de teclado default es number
    };

    useEffect(() => {
        searchPedidos();
    }, [])

    useEffect(() => {       
        searchPedidos();
    }, [form.ID_TIPO_ORDEN, form.NUMERO_CUENTA]);

    useEffect(() => {
        dataLocalContext?.ABRIR_MESAS && toggleDrawer(true)
    }, [dataLocalContext?.ABRIR_MESAS])
    
    const headerBar = 
    <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
        <Box sx={{ width: '58px', height: '40px', borderRadius: '10px', textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "white", color: '#00011F', '&:hover': { cursor: 'pointer' }}} onClick={() => toggleDrawer(false)}>  { ICON.BACK } </Box> 
        <Box>  CERRAR MESAS </Box>
    </Stack>;


    return (
        <IndexLayout headerBar={(open) && headerBar} footerBar={(pedido?.length > 0) && (!open) && <FooterComponent />}>
            <Box sx={{mt: -3}}>
                <CssBaseline />
                <Global styles={{ ".MuiDrawer-root > .MuiPaper-root": { height: "100%",  overflow: "visible" } }} />
                <Box sx={{ textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "var(--var-principal-morado)", color: 'white', height: '50px' }}>
                    <Box onClick={() => toggleDrawer(true)}> Abrir Mesas { ICON.FORK } </Box>
                </Box>
                <Box sx={{textAlign: "center", pt: 1, backgroundColor: "var(--var-principal-morado)", marginLeft: "15.85%", marginRight: "15.85%", borderRadius: "0px 0px 15px 15px", color: 'white', height: '50px', '&:hover': { cursor: 'pointer' } }} >
                    <Box onClick={() => toggleDrawer(true)}> { ICON.KEY_DOWN_DOUBLE } </Box>
                </Box>
                <br/>
                <Grid item xs={12}>
                    <Box sx={{p:1}}>
                        <Grid container spacing={1}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>    
                                MIS MESAS
                            </Grid>                                                      
                            <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
                                <Controls.SelectComponent className="css-bg-white" label="" list={List_Filtros.Salon} name="ID_TIPO_ORDEN" primaryItem="ORDENAR POR..." onChange={handleInputChange} value={form.ID_TIPO_ORDEN}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={5} lg={4} xl={4} xxl={4}>
                                <Controls.InputSearchComponent label="Ingresa Número de mesa" name="NUMERO_CUENTA" onChange={handleInputChange} value={form.NUMERO_CUENTA} icon={ICON.SEARCH} onClick={() => handleOpenModal("NUMERO_CUENTA")}/>
                            </Grid>
                        </Grid>
                    </Box>
                </Grid>
                <Grid item xs={12}>
                    <Box sx={{p:1}}>
                        <Box>{totalPedido} pedidos ingresados</Box>
                        <TableListaPedidos value={2} data={pedido} searchPedidos={searchPedidos} estacion={estacion} setPedidosSelectPadre={setPedidosSelectPadre} pedidosSelectPadre={pedidosSelectPadre} />
                    </Box>
                </Grid>

                <SwipeableDrawer
                    container={container}
                    anchor="bottom"
                    open={open}
                    onClose={() => toggleDrawer(false)}
                    onOpen={() => toggleDrawer(true)}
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
                                <Box sx={{p:1}}>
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
                                <Grid container spacing={1}>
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
                                                                <Grid key={UserUtil.getKey()} item xs={4} sm={4} md={3} lg={3} xl={3} xxl={3}>
                                                                    <Box key={UserUtil.newId()} sx={{ width: '100px', height: '60px', border: 1, cursor: (m.ESTADO) ? 'not-allowed' : 'pointer', backgroundColor: (m.ESTADO) ? '#070942' : '#F5F5F5', borderColor: '#C4C4C4', borderRadius: '10px 10px 10px 10px', textAlign: 'center', alignItems: 'center', p: 1 }} onClick={ () => asignarMesa(m)}>
                                                                        <Box key={UserUtil.newId()} sx={{fontSize: '18px', textAlign: 'center', alignItems: 'center', fontWeight: '500', fontStyle: 'bold', color: (m.ESTADO) ? 'white' :'#070942'}}>
                                                                            {m.NOMBRE}
                                                                        </Box>
                                                                        <Box key={UserUtil.newId()} sx={{fontSize: '12px', textAlign: 'center', alignItems: 'center', color: (m.ESTADO) ? 'white' :'#333333'}}>
                                                                            <Stack spacing={1} justifyContent="center" alignItems="center" direction="row">
                                                                                {
                                                                                    m.IS_MAYOR_HORA ? (
                                                                                        <Box sx={{display: "flex", alignItems: "center", fontSize: '12px', color: (m.ESTADO) ? 'white' :'#333333'}}>{ICON.TIMER_OUTLINE} {m.HOUR_MINUTES}</Box>
                                                                                    ) : (
                                                                                        m.MINUTES ? (
                                                                                            <Box sx={{display: "flex", alignItems: "center", fontSize: '12px', color: (m.ESTADO) ? 'white' :'#333333'}}>{ICON.TIMER_OUTLINE} {m.MINUTES}</Box>
                                                                                        ) : (
                                                                                            <Box><PersonIcon sx={{fontSize: '12px', color: (m.ESTADO) ? 'white' :'#333333'}}/> {m.CANTIDAD}</Box>
                                                                                        )
                                                                                    )
                                                                                }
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
                                </Grid>
                            </Box>
                            
                        </Grid>
                        <br/>
                        <Box sx={{fontSize: '12px', textAlign: 'center', alignItems: 'center'}}>
                            <Stack spacing={1} justifyContent="center" alignItems="center" direction="row">
                                <SquareIcon size="small" sx={{ color: '#F5F5F5', borderColor: 'black' }}/> Mesa Disponible
                                <SquareIcon size="small" sx={{ color: '#070942' }}/> Mesa Ocupada
                                <SquareIcon size="small" sx={{ color: '#333333' }}/> Mesa Bloqueada
                            </Stack>
                        </Box>
                    </Box>
                    

                    <Box sx={{ width: "100%", position: "fixed", bottom: "0" }} >
                        <Box sx={{ textAlign: "center", backgroundColor: "var(--var-principal-morado)", marginLeft: "15.85%", marginRight: "15.85%", borderRadius: "15px 15px 0px 0px", color: 'white', height: '50px', '&:hover': { cursor: 'pointer' }  }} >
                            <Box onClick={() => toggleDrawer(false)}> { ICON.KEY_UP_DOUBLE } </Box>
                        </Box>
                        <Box sx={{ textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "var(--var-principal-morado)", color: 'white', height: '50px' }}>
                            <Box onClick={() => toggleDrawer(false)}> Cerrar Mesas { ICON.FORK }</Box>
                        </Box>
                    </Box>
                </SwipeableDrawer>
            </Box>

            <ModalElegirMesa handleOpen={openTeclado} handleClose={() => setOpenTeclado(false)} params={mesaSelect} addMesa={e => addMesa(e)} estacion={estacion} />

            {nameInputNumeric && openModal && (
            <ModalSearchCuenta
                openModalTecladoNumerico={openModal}
                setOpenModalTecladoNumerico={setOpenModal}
                type={typeTecladoNumerico}
                formNumeric={form}
                setFormNumeric={setData}
                nameInputNumeric={nameInputNumeric}
                setNameInputNumeric={setNameInputNumeric}
                />
            )}
        </IndexLayout>
    );
});

const ModalElegirMesa = ({handleOpen, handleClose, params, addMesa, estacion}) => {
    const [ data, setData ] = useState({ID_CANAL_VENTA: estacion.ID_CANAL_VENTA, CANTIDAD_CLIENTES: 0});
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
            setData({CANTIDAD_CLIENTES: 0})
        }
    }
    
    const cerrarModal = () => {
        handleClose()
        setData({ID_CANAL_VENTA: estacion.ID_CANAL_VENTA, CANTIDAD_CLIENTES: 0})
    }

    useEffect(() => {
        loadCanalVenta();
    }, [])

    return (
        <Controls.ModalComponent maxWidth="xs" title="Elegiste la Mesa" handleOpen={handleOpen} handleClose={cerrarModal}>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box>
                        <Grid container spacing={1}>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>    
                                Selecciona Canal de Venta
                            </Grid>                                                      
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Controls.SelectComponent 
                                    sx={{textAlign: 'center', alignItems: 'center'}} 
                                    className="css-bg-white" 
                                    label="" 
                                    list={canalVenta} 
                                    name="ID_CANAL_VENTA" 
                                    onChange={({target}) => setData({...data, ID_CANAL_VENTA: target.value})} 
                                    value={data.ID_CANAL_VENTA}/>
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

const TableListaPedidos = ({ data, searchPedidos, pedidosSelectPadre, setPedidosSelectPadre, estacion, value}) => {
    const { push } = useHistory();
    const { setLoader } = useContext(Context);
    const {
        isAdmin,
        closeOptionsAdmin,
        optionsAdmin,
        setDataLocalContext,
        dataLocalContext,
    } = useAdminContext();


    // VARIABLES DE SEPERACION DE CUENTAS
    const [idPedidoSeleccionado, setIdPedidoSeleccionado] = useState(dataLocalContext?.ID_PEDIDO || null);
    const [pedidosSeleccionados, setPedidosSeleccionados] = useState(pedidosSelectPadre);

    const togglePedidos = (row) => {
        if (dataLocalContext && (row.ID_PEDIDO === parseInt(dataLocalContext.ID_PEDIDO))) return alert("No puedes seleccionar el mismo pedido");
    
        if (pedidosSeleccionados[row.ID_PEDIDO]?.FLG_PRINCIPAL && optionsAdmin.UNIR_CUENTA) {
          return alert("No puedes deseleccionar este pedido");
        }
        
        if (pedidosSeleccionados[row.ID_PEDIDO]) {
          delete pedidosSeleccionados[row.ID_PEDIDO];
          return setPedidosSeleccionados({...pedidosSeleccionados});
        }
    
        
        if (Object.entries(pedidosSeleccionados).length === 0) {
          setPedidosSeleccionados({ ...pedidosSeleccionados, [row.ID_PEDIDO]: { CORRELATIVO: row.CORRELATIVO, ID_PEDIDO: row.ID_PEDIDO, ID_CANAL_VENTA: row.ID_CANAL_VENTA, FLG_PRINCIPAL: true } });
          setDataLocalContext({
            ID_PEDIDO: optionsAdmin.UNIR_CUENTA ? null : dataLocalContext.ID_PEDIDO,
            PEDIDOS_SELECT: { ...pedidosSeleccionados, [row.ID_PEDIDO]: { CORRELATIVO: row.CORRELATIVO, ID_PEDIDO: row.ID_PEDIDO, ID_CANAL_VENTA: row.ID_CANAL_VENTA, FLG_PRINCIPAL: true } },
          });
        } else {
          setPedidosSeleccionados({ ...pedidosSeleccionados, [row.ID_PEDIDO]: { CORRELATIVO: row.CORRELATIVO, ID_PEDIDO: row.ID_PEDIDO, ID_CANAL_VENTA: row.ID_CANAL_VENTA } });
          setDataLocalContext({
            ID_PEDIDO: optionsAdmin.UNIR_CUENTA ? null : dataLocalContext.ID_PEDIDO,
            PEDIDOS_SELECT: { ...pedidosSeleccionados, [row.ID_PEDIDO]: { CORRELATIVO: row.CORRELATIVO, ID_PEDIDO: row.ID_PEDIDO, ID_CANAL_VENTA: row.ID_CANAL_VENTA } },
          });
        }
    }

    const dirigirPedidos = (row) => {
        if (optionsAdmin.UNIR_CUENTA) {
            if (row.ID_ESTADO === 7) return alert("No puedes agregar pedidos anulados");
            if (row.ID_ESTADO === 5) return alert("No puedes agregar pedidos cerrados");
            row.CUENTA_INDEPENDIENTE !== false && togglePedidos(row)
        } else if (optionsAdmin.SEPERACION_CUENTA) {
            if (row.ID_ESTADO === 7) return alert("No puedes agregar pedidos anulados");
            if (row.ID_ESTADO === 5) return alert("No puedes agregar pedidos cerrados");
            row.CUENTA_INDEPENDIENTE !== false && togglePedidos(row)
        } else if (optionsAdmin.TRANSFERIR_PRODUCTOS) {
            if (row.ID_ESTADO === 7) return alert("No puedes agregar pedidos anulados");
            if (row.ID_ESTADO === 5) return alert("No puedes agregar pedidos cerrados");
            row.CUENTA_INDEPENDIENTE !== false && togglePedidos(row)
        } else {
            if (row.CUENTA_INDEPENDIENTE === false) {
                push(`${frontPath.SALON_TOMA_PEDIDO}/${row.CUENTA_PADRE}`);
            } else if (row.ID_ESTADO === 5) {
                push(`${frontPath.SALON_PEDIDO_ANULADO}/${row.ID_PEDIDO}`);
            } else if (row.ID_ESTADO === 7) {
                push(`${frontPath.SALON_PEDIDO_ANULADO}/${row.ID_PEDIDO}`);
            } else {
                push(`${frontPath.SALON_TOMA_PEDIDO}/${row.ID_PEDIDO}`);
            }
        }
    };

    // LOGICA DE UNIR CUENTAS
    const unirCuentas = () => {
        let arrPedidos = [];
        if (Object.entries(pedidosSeleccionados).length === 0) return;
        
        for (let pedidoSelect in pedidosSeleccionados) {
          if (pedidosSeleccionados[pedidoSelect].FLG_PRINCIPAL) {
            arrPedidos.unshift(pedidosSeleccionados[pedidoSelect])
          } else {
            arrPedidos.push(pedidosSeleccionados[pedidoSelect])
          }
        }
        
        setLoader(true);
        LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
          queryId: 385,
          params: { 
            PEDIDOS: arrPedidos, 
            ID_TIENDA: estacion.ID_TIENDA,
            ID_CANAL_VENTA: 1 // estacion.ID_CANAL_VENTA - 1 -> POR DEFAULT
          },
          fnOk: () => {
            setDataLocalContext(null);
            setPedidosSeleccionados([]);
            searchPedidos();
            closeOptionsAdmin();
            setLoader(false);
          },
        });
      }

    const handleCancelarSelect = () => {
        closeOptionsAdmin();
        setDataLocalContext(null);
        setPedidosSeleccionados([]);
    };

    // LOGICA DE SEPARACION DE CUENTAS
    const agregarSeparacionCuenta = () => {      
        let arrPedidos = [];
        if (Object.entries(pedidosSeleccionados).length === 0) return;
        
        for (let pedidoSelect in pedidosSeleccionados) {
          if (pedidosSeleccionados[pedidoSelect].FLG_PRINCIPAL) {
            arrPedidos.unshift(pedidosSeleccionados[pedidoSelect])
          } else {
            arrPedidos.push(pedidosSeleccionados[pedidoSelect])
          }
        }
    
        setDataLocalContext({
          ID_PEDIDO: idPedidoSeleccionado,
          PEDIDOS_SELECT: arrPedidos,
        });
        push(`${frontPath.SALON_TOMA_PEDIDO}/${idPedidoSeleccionado}`);
    };

    const cancelarSepararCuentas = () => {
        setPedidosSeleccionados([]);
      setDataLocalContext((value) => { return { ID_PEDIDO: value?.ID_PEDIDO, PEDIDOS_SELECT: [] } });
        push(`${frontPath.SALON_TOMA_PEDIDO}/${idPedidoSeleccionado}`);
    }

    useEffect(() => {
        setPedidosSelectPadre(pedidosSeleccionados)
    }, [pedidosSeleccionados])
    
    useEffect(() => {
        let objPedidos = {};
    
        if (dataLocalContext) {
          if (dataLocalContext?.ID_PEDIDO) { // SEPARACION CUENTAS
            dataLocalContext?.PEDIDOS_SELECT?.forEach(pedido => {
              objPedidos = {
                ...objPedidos,
                [pedido.ID_PEDIDO]: pedido
              }
            })
          } else { // UNION DE CUENTAS
            objPedidos = dataLocalContext?.PEDIDOS_SELECT || {};
          }
        }
    
        setPedidosSeleccionados(objPedidos)
    }, [])

    return (
        <>
            <Box 
                sx={{
                    width: "100%",
                    overflow: "auto",
                    height:
                    optionsAdmin.UNIR_CUENTA || optionsAdmin.SEPERACION_CUENTA || optionsAdmin.TRANSFERIR_PRODUCTOS
                        ? "380px"
                        : "520px",
                }}
                className="scrollbar-box"
            >
            {(data?.length > 0) ? data.map((row,i) => (
                <Box sx={{ 
                    padding: "5px", 
                    pb: 1, 
                    cursor: 'pointer', 
                    display: "flex",
                    justifyContent: "flex-end"
                }} key={i} onClick={() => dirigirPedidos(row)}>
                    <CardPedidoComponent idx={i} row={row} pedidosSeleccionados={pedidosSeleccionados} sx={{width: row.CUENTA_INDEPENDIENTE === false ? "95%" : "100%",}}/>
                </Box>                                       
            )) : (
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell p={10} align="center">
                            No existen resultados en la búsqueda realizada
                            </TableCell>
                        </TableRow>
                    </TableHead>
                </Table>
                
                )}
            </Box>

            {optionsAdmin.UNIR_CUENTA && (
                <Stack
                direction="row"
                alignItems="stretch"
                spacing={2}
                sx={{ padding: "5px", paddingBottom: 1, height: "140px" }}
                >
                <Box
                    sx={{ width: "70%", overflow: "auto" }}
                    className="card-celeste-claro"
                >
                    <Typography variant="h6" sx={{ padding: "10px" }} component="span">
                    CUENTAS A UNIR
                    </Typography>
                    <Box>
                    {Object.keys(pedidosSeleccionados).map((nroPedido, index) => (
                        <Controls.ButtonComponent
                        title={pedidosSeleccionados[nroPedido].CORRELATIVO}
                        key={index}
                        className={pedidosSeleccionados[nroPedido]?.FLG_PRINCIPAL === true ? "card-azul" : "button-secondary"}
                        sx={{ margin: "5px" }}
                        />
                    ))}
                    </Box>
                </Box>
                <Stack
                    direction="column"
                    spacing={2}
                    justifyContent="center"
                    alignItems="center"
                    sx={{ width: "30%" }}
                >
                    <Controls.ButtonComponent
                    title="Confirmar"
                    className={"button-principal"}
                    onClick={unirCuentas}
                    />
                    <Controls.ButtonComponent
                    title="Cancelar"
                    onClick={handleCancelarSelect}
                    className={"button-secondary"}
                    />
                </Stack>
                </Stack>
            )}

            {optionsAdmin.SEPERACION_CUENTA && (
                <Stack
                direction="row"
                alignItems="stretch"
                spacing={2}
                sx={{ padding: "5px", paddingBottom: 1, height: "140px" }}
                >
                <Box
                    sx={{ width: "70%", overflow: "auto" }}
                    className="card-celeste-claro"
                >
                    <Typography variant="h6" sx={{ padding: "10px" }} component="span">
                    SELECCIONAR CUENTAS
                    </Typography>
                    <Box>
                    {Object.keys(pedidosSeleccionados).map((nroPedido, index) => (
                        <Controls.ButtonComponent
                        title={pedidosSeleccionados[nroPedido].CORRELATIVO}
                        key={index}
                        className="button-secondary"
                        sx={{ margin: "5px" }}
                        />
                    ))}
                    </Box>
                </Box>
                <Stack
                    direction="column"
                    spacing={2}
                    justifyContent="center"
                    alignItems="center"
                    sx={{ width: "30%" }}
                >
                    <Controls.ButtonComponent
                    title="Confirmar"
                    className={"button-principal"}
                    onClick={agregarSeparacionCuenta}
                    />
                    <Controls.ButtonComponent
                    title="Cancelar"
                    onClick={cancelarSepararCuentas}
                    className={"button-secondary"}
                    />
                </Stack>
                </Stack>
            )}

            {optionsAdmin.TRANSFERIR_PRODUCTOS && (
                <Stack
                direction="row"
                alignItems="stretch"
                spacing={2}
                sx={{ padding: "5px", paddingBottom: 1, height: "140px" }}
                >
                <Box
                    sx={{ width: "70%", overflow: "auto" }}
                    className="card-celeste-claro"
                >
                    <Typography variant="h6" sx={{ padding: "10px" }} component="span">
                    SELECCIONA CUENTAS PARA REALIZAR TRANSFERENCIAS
                    </Typography>
                    <Box>
                    {Object.keys(pedidosSeleccionados).map((nroPedido, index) => (
                        <Controls.ButtonComponent
                        title={pedidosSeleccionados[nroPedido].CORRELATIVO}
                        key={index}
                        className="button-secondary"
                        sx={{ margin: "5px" }}
                        />
                    ))}
                    </Box>
                </Box>
                <Stack
                    direction="column"
                    spacing={2}
                    justifyContent="center"
                    alignItems="center"
                    sx={{ width: "30%" }}
                >
                    <Controls.ButtonComponent
                    title="Confirmar"
                    className={"button-principal"}
                    onClick={agregarSeparacionCuenta}
                    />
                    <Controls.ButtonComponent
                    title="Cancelar"
                    onClick={cancelarSepararCuentas}
                    className={"button-secondary"}
                    />
                </Stack>
                </Stack>
            )}
        </>
    )
}

const numbers = [
    { id: "NUMBER", value: "7" },
    { id: "NUMBER", value: "8" },
    { id: "NUMBER", value: "9" },
    { id: "NUMBER", value: "4" },
    { id: "NUMBER", value: "5" },
    { id: "NUMBER", value: "6" },
    { id: "NUMBER", value: "1" },
    { id: "NUMBER", value: "2" },
    { id: "NUMBER", value: "3" },
    { id: "NUMBER", value: "0" },
]

const ModalSearchCuenta = ({ 
    openModalTecladoNumerico: openModal, 
    setOpenModalTecladoNumerico: setOpenModal,
    type = "number",
    formNumeric,
    setFormNumeric,
    nameInputNumeric,
    setNameInputNumeric,
 }) => {
    const [enteredNumber, setEnteredNumber] = useState();
    const actionTeclas = (value, number) => {
      if (value === "NUMBER") {
        if (type === "number") {
          let numeroEntero = enteredNumber
          setEnteredNumber(numeroEntero.toString() + number)
        }
  
        if (type === "decimal") {
          const unirTodosNumeros = enteredNumber.split(".").join("") + number;
          let separarNumerosBeforePoint = unirTodosNumeros.split("")
    
          if (separarNumerosBeforePoint[0] === "0") {
            separarNumerosBeforePoint = separarNumerosBeforePoint.slice(1, unirTodosNumeros.split("").length - 2).join("")
          } else {
            separarNumerosBeforePoint = separarNumerosBeforePoint.slice(0, unirTodosNumeros.split("").length - 2).join("")
          }
    
          let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(unirTodosNumeros.split("").length - 2, unirTodosNumeros.split("").length).join("")
          let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint;
    
          setEnteredNumber(numeroFinal)
        }
      }
    }
  
    const handleDelete = () => {
      if (type === "number") {
        const arrNumbers = enteredNumber.toString().split("");
        arrNumbers.splice(-1, 1)
        setEnteredNumber(arrNumbers.join("") || "")
      }
  
      if (type === "decimal") {
        const unirTodosNumeros = enteredNumber.split(".").join("");
        let longTotal = unirTodosNumeros.split("").length;
        let separarNumerosBeforePoint = unirTodosNumeros.split("").slice(0, longTotal - 3).join("") || "0"
    
        let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(longTotal - 3, longTotal)
        separarNumerosAfterPoint.pop()
        let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint.join("");
        
        setEnteredNumber(numeroFinal)
      }
    }
  
    const handleClickOperation = (value) => {
      if (type === "number") {
        if (parseInt(enteredNumber) === 0 && value === -1) return; 
        setEnteredNumber((parseInt(enteredNumber) + value))
      }
  
      if (type === "decimal") {
        if (parseInt(enteredNumber) === 0 && value === -1) return; 
        setEnteredNumber((parseFloat(enteredNumber) + value).toFixed(2))
      }
      
    }
  
    const closeModal = () => {
      setOpenModal(false)
      setNameInputNumeric(false)
      if (type === "number") {
        setEnteredNumber("0")
      }
  
      if (type === "decimal") {
        setEnteredNumber("0.00")
      }
    }
  
    const handleEnter = () => {
      setOpenModal(false)
      setNameInputNumeric(false)
      setFormNumeric({ ...formNumeric, [nameInputNumeric]: enteredNumber })
    }
  
    useEffect(() => {
      if (type === "number") {
        setEnteredNumber("0")
      }
  
      if (type === "decimal") {
        setEnteredNumber("0.00")
      }
    }, [])
  
    useEffect(() => {
      setEnteredNumber(formNumeric[nameInputNumeric])
    }, [nameInputNumeric])
  
    return (
      <Controls.ModalComponent
        handleOpen={openModal}
        handleClose={closeModal}
        maxWidth="xs"
        title={"Ingresa Número de mesa"}
      >
        <Controls.InputComponent 
            value={enteredNumber}
            type="number"
            name="NUMERO_CUENTA"
            label="Número de mesa"
        />

        <div className='tecladoNumerico'>
            <div className="teclado__delete tecladoNumerico__button" onClick={handleDelete}><span>{ICON.BACKSPACE}</span></div>
            
            <div className="teclado__numeros__proceso_pago">
                { numbers && 
                numbers.map(el => 
                <div key={`number_${el.value}`} onClick={() => actionTeclas(el.id, el.value)} className="tecladoNumerico__button" >
                    {el.value}
                </div>
                )}
            </div>
    
            <div className="teclado__enter tecladoNumerico__button" onClick={handleEnter}>
                <span>ENTER </span>
                <span>{ICON.ENTER}</span>
            </div>
        </div>
      </Controls.ModalComponent>
    )
}