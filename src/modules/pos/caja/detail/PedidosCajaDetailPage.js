
import React, { useEffect,useState,useContext } from 'react';
import { useHistory  } from 'react-router-dom';
import { TableCell, Stack, TableRow, Box, Grid, ButtonGroup, Typography, DialogContent, DialogActions, Button, Card } from '@mui/material';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';
import { List_Filtros } from "../../../../constants/combosConstants";
import CardPedidoComponent from "../components/CardPedidoComponent";
import FooterComponent from '../admin/FooterComponent';
import { makeStyles } from '@material-ui/core/styles';
import MenuItem from '@mui/material/MenuItem';
import { TextField } from '@mui/material';
import { BootstrapDialog, BootstrapDialogTitle } from "../../../../framework/components/form/modal/ModalComponent";
import IconButton from "@mui/material/IconButton";
import PersonIcon from '@mui/icons-material/Person';
import { MessageUtil } from '../../../../util/MessageUtil';
import useAdminContext from '../../../../hooks/useAdminContext';
import { frontPath } from '../../../../constants/path';

const useStyles = makeStyles({
  divFiltro: {
    width: '100%',
    height: '40px',
    border: '1px solid grey', 
    boxShadow: '0px 4px 4px 0px grey',
    paddingTop: 'calc(20px - 12px)',
    borderRadius: '5px 0px 0px 5px'
  },
  selectFiltro: {
    width: '100%',
    height: '40px',
    border: '1px solid grey', 
    boxShadow: '0px 4px 4px 0px grey'
  },
  cardCamarero: {
    border: '1px solid #00011F', 
    borderRadius: '5px',
    cursor: 'pointer',
    color: '#00011F'
  },
  activeCardCamarero: {
    backgroundColor: '#00011F',
    color: 'white'
  },

});

export const PedidosCajaDetailPage = () => {
  const classes = useStyles();
  //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
  const {setLoader} = useContext(Context);
  const [form, setForm] = useState({ID_AREA: 0, ID_ESTADO: 0, DESCRIPCION: '', ID_TIPO_ORDEN: 1, TEXTO_BUSQUEDA: ''});
  const [canalVenta, setCanalVenta] = useState([]);
  const [estados, setEstados] = useState([]);
  const [pedido, setPedidos] = useState([]);
  const [totalEstados, setTotalEstados] = useState({});
  const [totalPedido, setTotalPedidos] = useState(0);
  const [nameInputNumeric, setNameInputNumeric] = useState(null); // name del input
  const [openModal, setOpenModal] = useState(null); // modal
  const [typeTecladoNumerico, setTypeTecladoNumerico] = useState("number"); // typo de teclado numerico o decimal
  const [modalMoso, setModalMoso] = useState(false);
  const [camarero, setCamarero] = useState([]);
  const [activeCard, setActiveCard] = useState(0); // Activa la tarjeta del moso seleccionada
  const [idPerfil, setIdPerfil] = useState(0);
  const estacion = JSON.parse(localStorage.getItem("Estacion"));
  const [pedidosSelectPadre, setPedidosSelectPadre] = useState([])

  const handleOpenModal = (value, type) => {
    setNameInputNumeric(value); // name del input
    setOpenModal(true); // modal true o false
    setTypeTecladoNumerico(type); // tipo de teclado default es number
  };

  const handleClose = () => {
    setModalMoso(false);
  };

  const confirmar = () => {
    let {ID_PEDIDO, ID_USUARIO} = JSON.parse(window.sessionStorage.getItem("CAMARERO"));
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 397,
      params: {
        ID_PEDIDO,
        ID_USUARIO
      },
      fnOk: ({dataObject}) => {
        handleClose();
        MessageUtil('success', 'Cambio de camararero realizado con exito!', '');
        searchPedidos(form);
      },
    });
  };

  const handleInputChange = ({target}) => {
    let { value, name } = target;
    let formTemporal = form;
    formTemporal = {...form, [name]: value };
    searchPedidos(formTemporal);
    setForm({...form, [name]: value });
  }

  const searchPedidos = (formulario) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 365,
      params: {...formulario, ID_TIENDA: estacion?.ID_TIENDA},
      fnOk: ({ dataObject }) => {   
        let arrPedidos = dataObject.PEDIDOS?.map((el) => { return {...el, PEDIDOS_HIJOS: el?.PEDIDOS_HIJOS || [] }})
        setPedidos(arrPedidos);
        setTotalPedidos(arrPedidos ? arrPedidos.length : 0);
        setTotalEstados({
          ORDEN_ANULADA: dataObject.ORDEN_ANULADA,
          ORDEN_CERRADA: dataObject.ORDEN_CERRADA,
          ORDEN_DIFERIDA: dataObject.ORDEN_DIFERIDA,
          ORDEN_ENVIADA: dataObject.ORDEN_ENVIADA,
          ORDEN_INCOMPLETA: dataObject.ORDEN_INCOMPLETA,
          ORDEN_VACIA: dataObject.ORDEN_VACIA
        })
        setLoader(false);
      }
    });
  };

  const listCanalVentas = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 366,
      fnOk: ({dataList}) => { 
        const canalVenta = dataList;
        // canalVenta.push({value: 20, label: 'Otros'})
        setCanalVenta(canalVenta);
        setLoader(false);
      }
    });
  };

  const listEstados = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 367,
      fnOk: ({dataList}) => { 
        const estados = dataList;
        estados.push({value: 20, label: 'Otros'})
        setEstados(estados);
        setLoader(false);
      }
    });
  };

  const searchPerfilUsuario = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      // queryId: 329, //8095
      queryId: 392, //8090
      params: {},
      fnOk: ({dataObject}) => {
        setIdPerfil(dataObject?.ID_PERFIL ? dataObject?.ID_PERFIL : 0)
      }
    });
  };

  useEffect(() => {
    searchPedidos(form);
  }, [form]);

  useEffect(() => {           
    // setForm({...form, ID_AREA: estacion?.ID_CANAL_VENTA})
    searchPedidos(form);
    // searchPedidos({...form, ID_AREA: estacion?.ID_CANAL_VENTA});
    listCanalVentas();
    listEstados();
    searchPerfilUsuario();
  }, []);

  return (
    <IndexLayout footerBar={<FooterComponent />}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Box style={{ width: '98%', margin: 'auto' }}>
            <Grid container spacing={1}>
              <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3} >                                
                <Box variant="contained" aria-label="outlined primary button group" sx={{ width: '100%',textAlign: 'center',display: 'flex',flexDirection: 'row',}}>
                  <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4} >
                    <div className={classes.divFiltro}><span>FILTROS</span></div>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                    <SelectComponent list={canalVenta} name="ID_AREA" className={classes.selectFiltro} onChange={handleInputChange} value={form.ID_AREA}/>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                    <SelectComponent list={estados} name="ID_ESTADO" className={classes.selectFiltro} onChange={handleInputChange} value={form.ID_ESTADO}/>
                  </Grid>
                </Box>
              </Grid>                                                                                  
              <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
                <Controls.SelectComponent className={classes.selectFiltro} list={List_Filtros.Vitrina} name="ID_TIPO_ORDEN" onChange={handleInputChange} value={form.ID_TIPO_ORDEN}/>
              </Grid>
              <Grid item xs={12} sm={6} md={5} lg={4} xl={4} xxl={4}>
                <Controls.InputSearchComponent 
                  label="Ingresa número de cuenta" 
                  name="TEXTO_BUSQUEDA" 
                  onChange={handleInputChange} 
                  value={form.TEXTO_BUSQUEDA} 
                  icon={ICON.SEARCH}
                  onClick={() => handleOpenModal("TEXTO_BUSQUEDA")}
                />
              </Grid>
              {/* <Grid item xs={12} sm={6} md={5} lg={4} xl={4} xxl={4}>
                <Controls.InputSearchComponent label="Ingresa Texto de Búsqueda" className={classes.selectFiltro} name="TEXTO_BUSQUEDA" onChange={handleInputChange} value={form.TEXTO_BUSQUEDA} icon={ICON.SEARCH}/>
              </Grid> */}
            </Grid>
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Stack direction="row" spacing={2} alignItems="center" className="color-principal" sx={{ padding: "0 20px" }}>
            <Box>{totalPedido} pedidos ingresados</Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="">{totalEstados.ORDEN_VACIA}</Box>
              <Box>ORDEN VACÍA</Box>
            </Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="card-celeste-claro">{totalEstados.ORDEN_INCOMPLETA}</Box>
              <Box>ORDEN INCOMPLETA</Box>
            </Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="card-azul">{totalEstados.ORDEN_ENVIADA}</Box>
              <Box>ORDEN ENVIADA</Box>
            </Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="card-gray">{totalEstados.ORDEN_CERRADA}</Box>
              <Box>ORDEN CERRADA</Box>
            </Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="card-black">{totalEstados.ORDEN_ANULADA}</Box>
              <Box>ORDEN ANULADA</Box>
            </Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="card-anaranjado">{totalEstados.ORDEN_DIFERIDA}</Box>
              <Box>ORDEN DIFERIDA</Box>
            </Box>
          </Stack>
        </Grid>
        <Grid item xs={12}>
          <TableListaPedidos                
            title="Ajuste Diario"
            data={pedido}
            setModalMoso={setModalMoso}
            setActiveCard={setActiveCard}
            idPerfil={idPerfil}
            searchPedidos={searchPedidos}
            pedidosSelectPadre={pedidosSelectPadre}
            setPedidosSelectPadre={setPedidosSelectPadre}
            value={form.ID_AREA}
          />
        </Grid>
      </Grid>
      {nameInputNumeric && openModal && (
        <ModalSearchCuenta
            openModalTecladoNumerico={openModal}
            setOpenModalTecladoNumerico={setOpenModal}
            type={typeTecladoNumerico}
            formNumeric={form}
            setFormNumeric={setForm}
            nameInputNumeric={nameInputNumeric}
            setNameInputNumeric={setNameInputNumeric}
            />
        )}
      {modalMoso && (
        <ModalCamarero 
          handleOpen={modalMoso}
          handleClose={handleClose}
          confirmar={confirmar}
          camarero={camarero}
          setCamarero={setCamarero}
          activeCard={activeCard}
          setActiveCard={setActiveCard}
        />
      )}
    </IndexLayout>
  );
};

const TableListaPedidos = ({title, rowsPerPage, page, total, searchPedidos, onChangePage, onChangeRow, filter, pedidosSelectPadre, data, setPedidosSelectPadre, value, setModalMoso, setActiveCard, idPerfil}) => {
    const { push } = useHistory();
    const { setLoader } = useContext(Context);
    const estacion = JSON.parse(localStorage.getItem("Estacion"));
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

    const _new = () => {
      localStorage.setItem("id", "");
      push(`/almacen/ajuste-diario/ajuste-diario`);
    };
  
    const update = (id) => {
      localStorage.setItem("id", `${id}`);
      push(`/almacen/ajuste-diario/ajuste-diario/${id}`);
    };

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
        (row.CUENTA_INDEPENDIENTE !== false || row.ID_CANAL_VENTA !== 1) && togglePedidos(row)
    } else if (optionsAdmin.SEPERACION_CUENTA) {
        if (row.ID_ESTADO === 7) return alert("No puedes agregar pedidos anulados");
        if (row.ID_ESTADO === 5) return alert("No puedes agregar pedidos cerrados");
        (row.CUENTA_INDEPENDIENTE !== false || row.ID_CANAL_VENTA !== 1) && togglePedidos(row)
    } else if (optionsAdmin.TRANSFERIR_PRODUCTOS) {
        if (row.ID_ESTADO === 7) return alert("No puedes agregar pedidos anulados");
        if (row.ID_ESTADO === 5) return alert("No puedes agregar pedidos cerrados");
        (row.CUENTA_INDEPENDIENTE !== false || row.ID_CANAL_VENTA !== 1) && togglePedidos(row)
      } else {
        if (row.FLG_ENTREGADO) {
          push(`${frontPath.CAJA_PAGOS_PEDIDO}/${row.CUENTA_PADRE}`);
        } else if  (row.CUENTA_INDEPENDIENTE === false) {
            push(`${frontPath.CAJA_TOMA_PEDIDO}/${row.CUENTA_PADRE}`);
        } else if (row.ID_ESTADO === 5) {
            // push(`${frontPath.SALON_PEDIDO_ANULADO}/${row.ID_PEDIDO}`);
        } else if (row.ID_ESTADO === 7) {
            // push(`${frontPath.SALON_PEDIDO_ANULADO}/${row.ID_PEDIDO}`);
        } else {
            push(`${frontPath.CAJA_TOMA_PEDIDO}/${row.ID_PEDIDO}`);
        }
      }
    }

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
          ID_CANAL_VENTA: estacion.ID_CANAL_VENTA 
        },
        fnOk: (resp) => {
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
      push(`${frontPath.CAJA_TOMA_PEDIDO}/${idPedidoSeleccionado}`);
    };

    const cancelarSepararCuentas = () => {
      setPedidosSeleccionados([]);
      setDataLocalContext((value) => { return { ID_PEDIDO: value?.ID_PEDIDO, PEDIDOS_SELECT: [] } });
      push(`${frontPath.CAJA_TOMA_PEDIDO}/${idPedidoSeleccionado}`);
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
            width: '100%', 
            overflow: "auto", 
            maxHeight:
              optionsAdmin.UNIR_CUENTA || optionsAdmin.SEPERACION_CUENTA || optionsAdmin.TRANSFERIR_PRODUCTOS
                ? "380px"
                : "520px",
          }} 
          className="scrollbar-box">
          {(data?.length > 0) ? data.map((row,i) => ( 
          <Box
          sx={{ 
            padding: "5px", 
            pb: 1, 
            cursor: 'pointer', 
            display: "flex",
            alignItems: "flex-end",
            flexDirection: "column",
            gap: "15px"
          }} 
          key={i}
          onClick={() => dirigirPedidos(row)}
        >
          <CardPedidoComponent
               idx={i} 
               row={row} 
               pedidosSeleccionados={pedidosSeleccionados}
               value={value === 0 ? row.ID_CANAL_VENTA : value}
               dirigirPedidos={() => {}} 
               setModalMoso={setModalMoso} 
               setActiveCard={setActiveCard} 
               idPerfil={idPerfil} 
               sx={{width: row.CUENTA_INDEPENDIENTE === false && row.ID_CANAL_VENTA === 1 ? "95%" : "100%"}}
          />

          {
            row?.PEDIDOS_HIJOS?.map((row, index) => (
              <CardPedidoComponent
              key={index}
              idx={i} 
              row={row} 
              pedidosSeleccionados={pedidosSeleccionados}
              value={value === 0 ? row.ID_CANAL_VENTA : value}
              dirigirPedidos={dirigirPedidos} 
              setModalMoso={setModalMoso} 
              setActiveCard={setActiveCard} 
              idPerfil={idPerfil} 
              sx={{width: row.CUENTA_INDEPENDIENTE === false && row.ID_CANAL_VENTA === 1 ? "95%" : "100%"}}
              />
            ))
          }
        </Box>
          )) : (
          <TableRow>
            <TableCell p={10} colSpan={12} align="center">
              No existen resultados en la búsqueda realizada
            </TableCell>
          </TableRow>)}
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

const SelectComponent = React.memo(({list, label, onChange, value, name, disabled, className, error = null, primaryItem, sx}) => {

  const handleChange = (ev) => {
    if(onChange){
        onChange(ev);
    }
  }

  return (
        <TextField
          sx={sx}
          className={className}
          variant="outlined"
          value={(list?.length > 0) ? ((list.filter(x => x.value == value).length > 0) ? value : 0 ) : 0}
          label={label}
          size="small"
          onChange={handleChange}
          name={name}
          select
          fullWidth
          InputProps={{
            inputProps: { 
                readOnly: disabled || false
            }
          }}
          {...(error && {error:true, helperText: error, required: true})}
        >
          <MenuItem value={0} key={primaryItem || "Seleccione"}> {primaryItem ||"Seleccione"}</MenuItem>
          
          {(list?.length > 0) && list?.map( (x,i) => (
            <MenuItem value={x.value} key={`${x.label}_${i}`}>{(x.label == '' || x.label == null) ? 'No Label' : x.label}</MenuItem>
          )) }
        </TextField>
  );
})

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

// const ModalSearchCuenta = ({ 
//   openModalTecladoNumerico: openModal, 
//   setOpenModalTecladoNumerico: setOpenModal,
//   type = "number",
//   formNumeric,
//   setFormNumeric,
//   nameInputNumeric,
//   setNameInputNumeric,
// }) => {
//   const [enteredNumber, setEnteredNumber] = useState();
//   const actionTeclas = (value, number) => {
//     if (value === "NUMBER") {
//       if (type === "number") {
//         let numeroEntero = enteredNumber
//         setEnteredNumber(numeroEntero.toString() + number)
//       }

//       if (type === "decimal") {
//         const unirTodosNumeros = enteredNumber.split(".").join("") + number;
//         let separarNumerosBeforePoint = unirTodosNumeros.split("")
  
//         if (separarNumerosBeforePoint[0] === "0") {
//           separarNumerosBeforePoint = separarNumerosBeforePoint.slice(1, unirTodosNumeros.split("").length - 2).join("")
//         } else {
//           separarNumerosBeforePoint = separarNumerosBeforePoint.slice(0, unirTodosNumeros.split("").length - 2).join("")
//         }
  
//         let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(unirTodosNumeros.split("").length - 2, unirTodosNumeros.split("").length).join("")
//         let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint;
  
//         setEnteredNumber(numeroFinal)
//       }
//     }
//   }

//   const handleDelete = () => {
//     if (type === "number") {
//       const arrNumbers = enteredNumber.toString().split("");
//       arrNumbers.splice(-1, 1)
//       setEnteredNumber(arrNumbers.join("") || "")
//     }

//     if (type === "decimal") {
//       const unirTodosNumeros = enteredNumber.split(".").join("");
//       let longTotal = unirTodosNumeros.split("").length;
//       let separarNumerosBeforePoint = unirTodosNumeros.split("").slice(0, longTotal - 3).join("") || "0"
  
//       let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(longTotal - 3, longTotal)
//       separarNumerosAfterPoint.pop()
//       let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint.join("");
      
//       setEnteredNumber(numeroFinal)
//     }
//   }

//   const handleClickOperation = (value) => {
//     if (type === "number") {
//       if (parseInt(enteredNumber) === 0 && value === -1) return; 
//       setEnteredNumber((parseInt(enteredNumber) + value))
//     }

//     if (type === "decimal") {
//       if (parseInt(enteredNumber) === 0 && value === -1) return; 
//       setEnteredNumber((parseFloat(enteredNumber) + value).toFixed(2))
//     }
    
//   }

//   const closeModal = () => {
//     setOpenModal(false)
//     setNameInputNumeric(false)
//     if (type === "number") {
//       setEnteredNumber("0")
//     }

//     if (type === "decimal") {
//       setEnteredNumber("0.00")
//     }
//   }

//   const handleEnter = () => {
//     setOpenModal(false)
//     setNameInputNumeric(false)
//     setFormNumeric({ ...formNumeric, [nameInputNumeric]: enteredNumber })
//   }

//   useEffect(() => {
//     if (type === "number") {
//       setEnteredNumber("0")
//     }

//     if (type === "decimal") {
//       setEnteredNumber("0.00")
//     }
//   }, [])

//   useEffect(() => {
//     setEnteredNumber(formNumeric[nameInputNumeric])
//   }, [nameInputNumeric])

//   return (
//     <Controls.ModalComponent
//       handleOpen={openModal}
//       handleClose={closeModal}
//       maxWidth="xs"
//       title={"Ingresa Número de cuenta"}
//     >
//       <Controls.InputComponent 
//           value={enteredNumber}
//           type="number"
//           name="NUMERO_CUENTA"
//           label="Número de cuenta"
//       />

//       <div className='tecladoNumerico'>
//           <div className="teclado__delete tecladoNumerico__button" onClick={handleDelete}><span>{ICON.BACKSPACE}</span></div>
          
//           <div className="teclado__numeros">
//               { numbers && 
//               numbers.map(el => 
//               <div key={`number_${el.value}`} onClick={() => actionTeclas(el.id, el.value)} className="tecladoNumerico__button" >
//                   {el.value}
//               </div>
//               )}
//           </div>
  
//           <div className="teclado__enter tecladoNumerico__button" onClick={handleEnter}>
//               <span>ENTER </span>
//               <span>{ICON.ENTER}</span>
//           </div>
//       </div>
//     </Controls.ModalComponent>
//   )
// }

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
        let numeroEntero = enteredNumber;
        setEnteredNumber(numeroEntero.toString() + number);
      }

      if (type === "decimal") {
        const unirTodosNumeros = enteredNumber.split(".").join("") + number;
        let separarNumerosBeforePoint = unirTodosNumeros.split("");

        if (separarNumerosBeforePoint[0] === "0") {
          separarNumerosBeforePoint = separarNumerosBeforePoint
            .slice(1, unirTodosNumeros.split("").length - 2)
            .join("");
        } else {
          separarNumerosBeforePoint = separarNumerosBeforePoint
            .slice(0, unirTodosNumeros.split("").length - 2)
            .join("");
        }

        let separarNumerosAfterPoint = unirTodosNumeros
          .split("")
          .slice(
            unirTodosNumeros.split("").length - 2,
            unirTodosNumeros.split("").length
          )
          .join("");
        let numeroFinal =
          separarNumerosBeforePoint + "." + separarNumerosAfterPoint;

        setEnteredNumber(numeroFinal);
      }
    }
  };

  const handleDelete = () => {
    if (type === "number") {
      const arrNumbers = enteredNumber.toString().split("");
      arrNumbers.splice(-1, 1);
      setEnteredNumber(arrNumbers.join("") || "");
    }

    if (type === "decimal") {
      const unirTodosNumeros = enteredNumber.split(".").join("");
      let longTotal = unirTodosNumeros.split("").length;
      let separarNumerosBeforePoint =
        unirTodosNumeros
          .split("")
          .slice(0, longTotal - 3)
          .join("") || "0";

      let separarNumerosAfterPoint = unirTodosNumeros
        .split("")
        .slice(longTotal - 3, longTotal);
      separarNumerosAfterPoint.pop();
      let numeroFinal =
        separarNumerosBeforePoint + "." + separarNumerosAfterPoint.join("");

      setEnteredNumber(numeroFinal);
    }
  };

  const handleClickOperation = (value) => {
    if (type === "number") {
      if (parseInt(enteredNumber) === 0 && value === -1) return;
      setEnteredNumber(parseInt(enteredNumber) + value);
    }

    if (type === "decimal") {
      if (parseInt(enteredNumber) === 0 && value === -1) return;
      setEnteredNumber((parseFloat(enteredNumber) + value).toFixed(2));
    }
  };

  const closeModal = () => {
    setOpenModal(false);
    setNameInputNumeric(false);
    if (type === "number") {
      setEnteredNumber("0");
    }

    if (type === "decimal") {
      setEnteredNumber("0.00");
    }
  };

  const handleEnter = () => {
    setOpenModal(false);
    setNameInputNumeric(false);
    setFormNumeric({ ...formNumeric, [nameInputNumeric]: enteredNumber });
  };

  useEffect(() => {
    if (type === "number") {
      setEnteredNumber("0");
    }

    if (type === "decimal") {
      setEnteredNumber("0.00");
    }
  }, []);

  useEffect(() => {
    setEnteredNumber(formNumeric[nameInputNumeric]);
  }, [nameInputNumeric]);

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={closeModal}
      maxWidth="xs"
      title={"Ingresa Número de cuenta"}
    >
      <Controls.InputComponent
        value={enteredNumber}
        type="number"
        name="NUMERO_CUENTA"
        label="Número de cuenta"
      />

      <div className="tecladoNumerico">
        <div
          className="teclado__delete tecladoNumerico__button"
          onClick={handleDelete}
        >
          <span>{ICON.BACKSPACE}</span>
        </div>

        <div className="teclado__numeros__proceso_pago">
          {numbers &&
            numbers.map((el) => (
              <div
                key={`number_${el.value}`}
                onClick={() => actionTeclas(el.id, el.value)}
                className="tecladoNumerico__button"
              >
                {el.value}
              </div>
            ))}
        </div>

        <div
          className="teclado__enter tecladoNumerico__button"
          onClick={handleEnter}
        >
          <span>ENTER </span>
          <span>{ICON.ENTER}</span>
        </div>
      </div>
    </Controls.ModalComponent>
  );
};

const ModalCamarero = ({ handleClose, handleOpen, confirmar, camarero, setCamarero, activeCard, setActiveCard}) => {
  const classes = useStyles();

  const listCamarero = (ID_TIENDA) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 394,
      params: {ID_TIENDA},
      fnOk: ({dataList}) => { 
        setCamarero(dataList);
      }
    });
  };

  const selectCamarero = (ID_USUARIO) => {
    let camarero = JSON.parse(window.sessionStorage.getItem("CAMARERO"));
    window.sessionStorage.setItem("CAMARERO", JSON.stringify({...camarero, ID_USUARIO}));
    setActiveCard(ID_USUARIO);
  };

  useEffect(() => {
    const estacion = window.localStorage.getItem('Estacion') ? JSON.parse(window.localStorage.getItem('Estacion')) : {}
    const {ID_TIENDA} = estacion;
    listCamarero(ID_TIENDA);
  }, []);
  
  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={handleOpen}
        fullWidth={true}
        maxWidth={"lg"}
      >
        {/* <Box
          style={{
            width: "95%",
            height: "20px",
            margin: "10px auto",
            position: "relative",
          }}
        >
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: "absolute",
              right: "-10px",
              top: "-10px",
              color: "#070942",
            }}
          >
            {ICON.CLOSE}
          </IconButton>
        </Box> */}
        <BootstrapDialogTitle
          onClose={handleClose}
        >
          SELECCIONA RESPONSABLE DE MESA
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <Card > 
            <Grid container spacing={2} sx={{paddingBottom: 0, paddingTop: 0}}>

              {camarero.length > 0 && 
              camarero.map((row, i) => (
              <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3} onClick={() => selectCamarero(row.ID_USUARIO)} key={row.ID_USUARIO}>
                <Box className={activeCard === row.ID_USUARIO ? classes.activeCardCamarero : classes.cardCamarero} >
                  <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="center">
                    <PersonIcon  fontSize='large' style={{ color: activeCard === row.ID_USUARIO ? 'white' : '#00011F' }}/>
                    <Stack direction="column" spacing={0.5} alignItems="center" justifyContent="left">
                      <Typography variant="subtitle2" gutterBottom  component="div">{row.NOMBRE_COMPLETO}</Typography>
                      <Typography variant="subtitle2" gutterBottom  component="div">{'CAMARERO'}</Typography>
                    </Stack>
                  </Stack>
                </Box>
              </Grid>))}

            </Grid>
          </Card>
        </DialogContent>
        <DialogActions>
          <Stack
            p={1}
            spacing={2}
            width="100%"
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Button
              className="button-principal"
              variant="contained"
              onClick={handleClose}
            >
              CANCELAR
            </Button>
            <Button
              className="button-principal"
              variant="contained"
              onClick={confirmar}
            >
              CONFIRMAR
            </Button>
          </Stack>
        </DialogActions>
      </BootstrapDialog>
    </>
  );
};