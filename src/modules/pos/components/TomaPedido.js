import React, { useEffect, useRef, useState, useContext } from "react";
import {
  Paper,
  Box,
  Grid,
  Stack,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
  DialogContent, 
  DialogActions, 
  Typography, 
} from "@mui/material";
import { ICON } from "../../../framework/components/form/icons/Icons";
import Controls from "../../../framework/components/Controls";
import TecladoAlfanumerico from "./TecladoAlfanumerico";
import { useFormTeclado } from "../../../hooks/useFormTeclado";
import TecladoNumerico from "../components/TecladoNumerico";
import {  BootstrapDialog } from "../../../framework/components/form/modal/ModalComponent";
import IconButton from '@mui/material/IconButton';
import { useFormValidation } from "../../../hooks/useFormValidation";
import GroupIcon from '@mui/icons-material/Group';
import { useParams } from "react-router";
import { LoadUtil } from "../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../EnvConstants";
import { Context } from "../../../framework/layout/ContainerLayout";
import { MessageUtil } from '../../../util/MessageUtil';
import { ComponentsUtil } from "../../../util/ComponentsUtil";
import { KeyNumeric } from "../../../framework/components/keys/numeric/KeyNumeric";
import useAdminContext from "../../../hooks/useAdminContext";
import { DownloadUtil } from "../../../util/DownloadUtil";
import { AccesoAdminModal } from "./AccesoAdminModal";
const estacion = JSON.parse(localStorage.getItem("Estacion") || "{}");

export default function TomaPedido({
  productos,
  setProductos,
  setProductSelect,
  productSelect,
  actualizarProducto,
  deleteProducto,
  dataCabecera,
  getDataCabecera,
  updateCanalVenta,
  sendProductos,
  eliminarMultiProductos,
  precioPedido,
  aplicarDescuento,
  actualizarEstadoPedido,
  isSend,
  pagarPedido,
  desagruparProductos,
  comboSelect,
  setComboSelect,
  actualizarPedido,
  setListProductsSelect,
  actualizarCantProducto,
  isCaja = false,
}) {
  const { setLoader } = useContext(Context);

  const [openModalDelete, setOpenModalDelete] = useState();
  const [openModal, setOpenModal] = useState();
  const [openTeclado, setOpenTeclado] = useState(false);
  const [nameInputNumeric, setNameInputNumeric] = useState('');
  const [form, setForm] = useState({ cantidad: 0, desagrupar: 0}); 
  const [confirmUngroup, setConfirmUngroup] = useState(false);
  
  const [modalEditClient, setModalEditClient] = useState(false);
  const [modalObservaciones, setModalObservaciones] = useState(false);
  const {data, setData, handleInputFormChange} = useFormValidation({ OBSERVACION: "" }); 
  const [multiSelectProduct, setMultiSelectProduct] = useState([])

  const [productoSelectForCantidad, setProductoSelectForCantidad] = useState(null)
  const [cantidadProductos, setCantidadProductos] = useState(dataCabecera.CANTIDAD_ITEMS)
  const [modalElegirMesaSalon, setModalElegirMesaSalon] = useState(false);
  const {isAdmin, openOptionsAdmin} = useAdminContext();
  const [openModalAdmin, setOpenModalAdmin] = useState(false)
  const [isHandleClickPrecuenta, setIsHandleClickPrecuenta] = useState(false)
  const [optionsAuthModal, setOptionsAuthModal] = useState({})
  const [pedidoProgramado, setPedidoProgramado] = useState({})

  const addQuantity = (isSend, data, event) => {
    if (pedidoProgramado?.FLG_ENTREGADO) return; // Validar Pedido Programado
    if (isSend) return;
    event.stopPropagation()
    setOpenTeclado(true);
    setNameInputNumeric("cantidad")
    setProductoSelectForCantidad(data)
    setForm({ ...form, cantidad: data.CANTIDAD })
  }

  const handleClickEnterNumeric = (numberIngresado) => {
    if (numberIngresado === 0 || numberIngresado === '0') return 
    actualizarCantProducto(productoSelectForCantidad, numberIngresado)
  }

  const handleMultiSelectProduct = (idPedidoProduct) => {
    if (multiSelectProduct.includes(idPedidoProduct)) {
      let arrMultiProduct = multiSelectProduct.filter(el => el !== idPedidoProduct)
      setMultiSelectProduct(arrMultiProduct)
    } else {
      setMultiSelectProduct([
        ...multiSelectProduct,
        idPedidoProduct
      ])
    } 
  }

  const handleClose = () => {
    setConfirmUngroup(false);
    setProductSelect(null)
  }

  const productUngroup = () => {
    let cantOrigen = productSelect.CANTIDAD;
    let i = 0;
    const newProducts = [];
    let SIN = [];
    let variantes = [];

    productSelect.MODIFICADORES &&
    productSelect.MODIFICADORES.forEach((modificador) => {
      modificador.ID_PRODUCTO = productSelect.ID_PRODUCTO;

      modificador.VARIANTES.forEach((variante) => {
        variante.ID_MODIFICADOR = modificador.ID_MODIFICADOR;
        variante.ID_PRODUCTO_PADRE = productSelect.ID_PRODUCTO;
        variante.PRODUCTOS_COMPOSION_VARIANTE = 
          variante.COMPOSICION_VARIANTE && typeof variante.COMPOSICION_VARIANTE === "string"
            ? JSON.parse(variante.COMPOSICION_VARIANTE) 
            : variante.COMPOSICION_VARIANTE;
        variante.ID_VARIANTE ? variantes.push(variante) : SIN.push(variante);
      });
    }); 

    while(i < cantOrigen) {
      let newM = productSelect.MODIFICADORES 
        ? JSON.parse(JSON.stringify(productSelect?.MODIFICADORES))
        : null;

      newProducts.push(
        { 
          ID_PRODUCTO: productSelect.ID_PRODUCTO, 
          ID_SUB_CATEGORIA: productSelect.ID_SUB_CATEGORIA,
          NOMBRE: productSelect.NOMBRE,
          INGREDIENTES: productSelect.CONFIGURACION_VENTA !== "Sin Configuracion de venta"
            ? productSelect.CONFIGURACION_VENTA
            : [],
          SIN: JSON.stringify(SIN),
          VARIANTES: JSON.stringify(variantes),
          INDISPENSABLE: 0,
          MODIFICADORES: newM,
          PRECIO: productSelect.PRECIO_BASE,
          OBSERVACION: productSelect.OBSERVACION || "",
          CANTIDAD: 1,
          IGV: productSelect.IGV,
          SUB_TOTAL: productSelect.SUB_TOTAL,
          TOTAL: productSelect.TOTAL
        }
      );
      i++;
    }
    desagruparProductos(productSelect, newProducts)
    setProductSelect(null)
  };

  const handleClickDesagrupar = (data, index, event) => {
    event.stopPropagation()
    setConfirmUngroup(true);
    setProductSelect({...data, index});
  }

  const editClient = () => {
    if (dataCabecera.NOMBRE_CANAL_VENTA === "Salon") {
      setModalElegirMesaSalon(true)
    }
    
    if (dataCabecera.NOMBRE_CANAL_VENTA !== "Salon") {
      setModalEditClient(true);
    }
  };

  const handleClickProduct = (el, index) => {
    console.log(pedidoProgramado)
    if (pedidoProgramado?.FLG_ENTREGADO) return; // Validar Pedido Programado
    if (el.ID_TIPO_PRODUCTO_VENTA === 4) { // PRODUCTO COMBO
      if (el.FLG_ENVIADO) {
        handleMultiSelectProduct(el.ID_PEDIDO_PRODUCTO) 
      } else {
        setComboSelect(true)
        setProductSelect && setProductSelect({...el, index})
        setListProductsSelect && setListProductsSelect((typeof el.COMBOS_ADD === "string" ? JSON.parse(el.COMBOS_ADD): el.COMBOS_ADD) || []) // Agregamos productos combo
        // console.log((typeof el.COMBOS_ADD === "string" ? JSON.parse(el.COMBOS_ADD): el.COMBOS_ADD) || [])
      }
    } else {
      console.log(el)
      setComboSelect(null)
      if (el.FLG_ENVIADO) {
        handleMultiSelectProduct(el.ID_PEDIDO_PRODUCTO) 
      } else {
        setProductSelect && setProductSelect({...el, index})
      }
    }
  }

  //  CARD DE PRODUCTOS - DESCARGA DIRECTA || COMBO
  const ProductoDescargaDirecta = ({el, index}) => {
    return (
      <>
        <TableRow
          sx={{ cursor: "pointer" }}
          className={
            el.FLG_ENVIADO && multiSelectProduct.includes(el.ID_PEDIDO_PRODUCTO) 
            ? "css-bg-celeste" 
            : `${el.ID_PEDIDO_PRODUCTO === productSelect?.ID_PEDIDO_PRODUCTO ? "card-azul css-font-white" : ""}`
          }
          onClick={() => handleClickProduct(el, index)}
        >
          <TableCell sx={{ padding: "5px 16px" }}>
            <span
              style={{
                background: "#EBECFF",
                padding: "8px 10px",
                borderRadius: "5px",
              }}
              onClick={(e) => addQuantity(el.FLG_ENVIADO, el, e)}
            >
              {el.CANTIDAD || "01"}
            </span>
          </TableCell>
          <TableCell sx={{ padding: "5px 16px", width: "120px", color: "inherit" }}>
            {el.NOMBRE}
            {el.MODIFICADORES &&
              (typeof el.MODIFICADORES === "string" ? JSON.parse(el.MODIFICADORES) : el.MODIFICADORES).map((modificador, index) => (
                <React.Fragment key={index}>
                  <span key={index}>
                    {modificador?.VARIANTES &&
                      modificador.VARIANTES.map((variante, index) => (
                        <React.Fragment key={index}>
                          <br />
                          <span>{modificador.NOMBRE_MODIFI} {variante.NOMBRE} {variante.TIPO === "VARIANTE" && variante.CANTIDAD} <span style={{ color: "#00930f" }}>{(variante.PRECIO !== undefined && variante.PRECIO !== null && variante.PRECIO !== 0) && `+S/${variante.PRECIO}`}</span></span>
                        </React.Fragment>
                      ))}
                  </span>
                </React.Fragment>
              ))}
            <Typography variant="subtitle2" component="div" sx={{ display: "flex", gap: "3px", alignItems: "center" }} className={el.ID_PEDIDO_PRODUCTO === productSelect?.ID_PEDIDO_PRODUCTO ? "css-font-white" : "css-font-blue-light"}>{el.OBSERVACION && ICON.INFO}{el.OBSERVACION}</Typography>
          </TableCell>
          <TableCell sx={{ padding: "5px 16px", color: "inherit" }}>S/{ComponentsUtil.formatMoney(el.SUB_TOTAL)}</TableCell>
          <TableCell sx={{ padding: "5px 16px", color: "inherit" }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              { 
              parseFloat(el.TOTAL) !== parseFloat(el.TOTAL_SIN_DESCUENTO)
              ? 
                <Box sx={{ width: "80px" }}>
                  <Typography variant="subtitle2" component="div" sx={{ textDecoration: "line-through" }}>S/{ComponentsUtil.formatMoney(el.SUB_TOTAL * (el.CANTIDAD || 1))}</Typography>
                  <Typography variant="subtitle2" component="div" sx={{ color: "red" }}>S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
                </Box>
              : <Typography sx={{ width: "80px" }} variant="subtitle2" component="div">S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
              }

              {el.FLG_ENVIADO ? (
                <Controls.ButtonIconComponent className={el.ID_PEDIDO_PRODUCTO === productSelect?.ID_PEDIDO_PRODUCTO ? "css-font-white" : null} icon={ICON.CHECK} />
              ) : (
                <Controls.ButtonIconComponent
                  icon={ICON.DELETE}
                  title="Eliminar"
                  className={el.ID_PEDIDO_PRODUCTO === productSelect?.ID_PEDIDO_PRODUCTO ? "css-font-white" : null}
                  onClick={(e) => deleteProducto(e, el)}
                  disabled={pedidoProgramado?.FLG_ENTREGADO || false}
                />
              )}
            </Stack>
          </TableCell>
        </TableRow>
        {(el.CANTIDAD > 1 && !el.FLG_ENVIADO) && 
          <tr
          onClick={(e) => handleClickDesagrupar(el, index, e)}
          >
            <td 
              colSpan={4} 
              className={"table-btn-desagrupar"} 
            >
              DESAGRUPAR
            </td>
          </tr>
        } 
      </>
    )
  }

  const ProductoCombo = ({el, index}) => {
    return (
      <>
        <TableRow
          sx={{ cursor: "pointer" }}
          className={el.FLG_ENVIADO && multiSelectProduct.includes(el.ID_PEDIDO_PRODUCTO) ? "css-bg-celeste" : ""}
          onClick={() => handleClickProduct(el, index)}
        >
          <TableCell sx={{ padding: "5px 16px" }}>
            <span
              style={{
                background: "#EBECFF",
                padding: "8px 10px",
                borderRadius: "5px",
              }}
              // onClick={(e) => addQuantity(el.FLG_ENVIADO, el, e)}
            >
              {el.CANTIDAD || "01"}
            </span>
          </TableCell>
          <TableCell sx={{ padding: "5px 16px", width: "120px" }}>
            <Typography variant="subtitle2" component="div" sx={{ color: "#00930F" }}>Producto Combo</Typography>
            {el.NOMBRE}
            <Typography variant="subtitle2" component="div" sx={{ display: "flex", gap: "3px", alignItems: "center" }} className="css-font-blue-light">{el.OBSERVACION && ICON.INFO}{el.OBSERVACION}</Typography>
          </TableCell>
          <TableCell sx={{ padding: "5px 16px" }}>S/{ComponentsUtil.formatMoney(el.SUB_TOTAL)}</TableCell>
          <TableCell sx={{ padding: "5px 16px" }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              { 
              parseFloat(el.TOTAL) !== parseFloat(el.TOTAL_SIN_DESCUENTO)
              ? 
                <Box sx={{ width: "80px" }}>
                  <Typography variant="subtitle2" component="div" sx={{ textDecoration: "line-through" }}>S/{ComponentsUtil.formatMoney(el.TOTAL_SIN_DESCUENTO)}</Typography>
                  <Typography variant="subtitle2" component="div" sx={{ color: "red" }}>S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
                </Box>
              : <Typography sx={{ width: "80px" }} variant="subtitle2" component="div">S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
              }

              {el.FLG_ENVIADO ? (
                <Controls.ButtonIconComponent icon={ICON.CHECK} />
              ) : (
                <Controls.ButtonIconComponent
                  icon={ICON.DELETE}
                  title="Eliminar"
                  onClick={(e) => deleteProducto(e, el)}
                  disabled={pedidoProgramado?.FLG_ENTREGADO || false}  
                />
              )}
            </Stack>
          </TableCell>
        </TableRow>
      </>
    )
  }

  const printComandaCopy = () => {
    let comanda = {};
    let arrTiendasImpresora = []
    let arrProductsNotSend = productos.filter(producto => !producto.FLG_ENVIADO && producto.IMPRESION)
    let arrCombo = productos.filter(producto => !producto.FLG_ENVIADO && producto.PRODUCTO_VENTA === "Combo")
    let arrProductsCombo = []

    arrCombo.forEach(combo => 
      typeof combo?.COMBOS_ADD === "string" 
        ? JSON.parse(combo?.COMBOS_ADD || "[]").forEach(producto => arrProductsCombo.push(producto))
        : combo?.COMBOS_ADD?.forEach(producto => arrProductsCombo.push(producto))
    )

    let arrIdImpresoras = Array.from(arrProductsNotSend.concat(arrProductsCombo), producto => (producto.IMPRESION && !producto.FLG_ENVIADO) && Array.from(typeof producto.IMPRESION === "string" ? JSON.parse(producto.IMPRESION || '[]') : producto.IMPRESION, impresion => impresion.ID_TIENDA_IMPRESORA ))
    
    arrIdImpresoras.forEach(impresora => {
      impresora?.forEach(id => { comanda[id] = {ID_TIENDA_IMPRESION: id} })
    });

    (arrIdImpresoras && arrIdImpresoras[0]) && arrIdImpresoras[0].forEach(el => {
      let impresora = { ID_TIENDA_IMPRESORA: el }
      arrTiendasImpresora.push(impresora)
    })

    comanda = { ID_PEDIDO: dataCabecera.ID_PEDIDO, IMPRESO_TIENDA: arrTiendasImpresora }

    // arrProductsNotSend.concat(arrProductsCombo).forEach(producto => {
    //   if (producto.FLG_ENVIADO) return;
    //   (typeof producto.IMPRESION === "string" ? JSON.parse(producto.IMPRESION || '[]') : producto?.IMPRESION || []).forEach(impresora => {
    //     let productosComanda = comanda[impresora.ID_TIENDA_IMPRESORA]?.PRODUCTOS || []
    //     comanda[impresora.ID_TIENDA_IMPRESORA].PRODUCTOS = [...productosComanda, producto]
    //   })
    // })
    
    searchReportComandas(dataCabecera.ID_PEDIDO, comanda)
  }

  const printComanda = () => {
    let arrProductos = []
    let arrProductsNotSend = productos.filter(producto => !producto.FLG_ENVIADO && producto.IMPRESION)
    let arrCombo = productos.filter(producto => !producto.FLG_ENVIADO && producto.PRODUCTO_VENTA === "Combo")
    let arrProductsCombo = []
    let arrImpresorasUnicas = []

    arrCombo.forEach(combo => 
      typeof combo?.COMBOS_ADD === "string" 
        ? JSON.parse(combo?.COMBOS_ADD || "[]").forEach(producto => arrProductsCombo.push({...producto, PRODUCTO_VENTA: "Combo", NOMBRE_COMBO: combo.NOMBRE}))
        : combo?.COMBOS_ADD?.forEach(producto => arrProductsCombo.push({...producto, PRODUCTO_VENTA: "Combo", NOMBRE_COMBO: combo.NOMBRE}))
    )
    let arrIdImpresoras = Array.from(arrProductsNotSend.concat(arrProductsCombo), producto => (producto.IMPRESION && !producto.FLG_ENVIADO) && Array.from(typeof producto.IMPRESION === "string" ? JSON.parse(producto.IMPRESION || '[]') : producto.IMPRESION, impresion => impresion.ID_TIENDA_IMPRESORA ))
    arrIdImpresoras = Object.values(arrIdImpresoras).length ? Object.values(arrIdImpresoras).reduce((a, b) => a.concat(b)) : []
    arrIdImpresoras = arrIdImpresoras.filter((el,index) => arrIdImpresoras.indexOf(el) === index)
    arrIdImpresoras.forEach(id => { arrImpresorasUnicas.push({ID_TIENDA_IMPRESION: id})});
    arrProductos = arrProductsNotSend.concat(arrProductsCombo);

    arrProductos.forEach(producto => {
      if (producto.PRODUCTO_VENTA === "Combo") { // Producto Combo
        let arrIds = Array.from((typeof producto?.IMPRESION === "string" 
        ? JSON.parse(producto?.IMPRESION || "[]")
        : producto?.IMPRESION), el => el.ID_TIENDA_IMPRESORA)
        producto.ID_IMPRESION = arrIds.filter((item,index) => arrIds.indexOf(item) === index);
        return producto
      } else if (producto.PRODUCTO_VENTA !== "Combo") { // Producto No Combo
        let arrIds = Array.from((typeof producto?.IMPRESION === "string" 
        ? JSON.parse(producto?.IMPRESION || "[]")
        : producto?.IMPRESION), el => el.ID_TIENDA_IMPRESORA)
        producto.ID_IMPRESION = arrIds.filter((item,index) => arrIds.indexOf(item) === index);
        return producto
      }
    })

    arrImpresorasUnicas.forEach(impresora => {
      arrProductos.forEach(producto => {
        if (producto.ID_IMPRESION.includes(impresora.ID_TIENDA_IMPRESION)) {
          impresora.PRODUCTOS = [...impresora.PRODUCTOS || [], producto]
        }
      })
    })

    if (arrImpresorasUnicas.length) {
      arrImpresorasUnicas.forEach(impresora => {
        let arrProductosCombos = impresora.PRODUCTOS.filter(el => el.PRODUCTO_VENTA === "Combo")
        let arrProductosNoCombos = impresora.PRODUCTOS.filter(el => el.PRODUCTO_VENTA !== "Combo")
        let arrNewProductos = arrProductosNoCombos.map(producto => {
          let arrCon = (typeof producto?.MODIFICADORES === "string" ? JSON.parse(producto?.MODIFICADORES || "[]") : producto?.MODIFICADORES || []).filter(el => el.FLG_VARIANTE && el)
          let arrSin = (typeof producto?.MODIFICADORES === "string" ? JSON.parse(producto?.MODIFICADORES || "[]") : producto?.MODIFICADORES || []).filter(el => !el.FLG_VARIANTE && el)
          return {
            PRODUCTO_VENTA: producto.PRODUCTO_VENTA,
            CANTIDAD: producto.CANTIDAD,
            NOMBRE: producto.NOMBRE,
            CON: arrCon.map(el => ({ NOMBRE_MODIFI: el.NOMBRE_MODIFI, VARIANTES: el.VARIANTES || [] })),
            SIN: arrSin.map(el => ({ NOMBRE_MODIFI: el.NOMBRE_MODIFI, VARIANTES: el.VARIANTES || [] })),
            OBSERVACION: producto.OBSERVACION
          }
        })
  
        arrNewProductos = [...arrNewProductos, ...arrProductosCombos.map(producto => {
          let arrCon = (typeof producto?.MODIFICADORES_ADD === "string" ? JSON.parse(producto?.MODIFICADORES_ADD || "[]") : producto?.MODIFICADORES_ADD || []).filter(el => el.FLG_VARIANTE && el)
          let arrSin = (typeof producto?.MODIFICADORES_ADD === "string" ? JSON.parse(producto?.MODIFICADORES_ADD || "[]") : producto?.MODIFICADORES_ADD || []).filter(el => !el.FLG_VARIANTE && el)
   
          return {
            PRODUCTO_VENTA: producto.PRODUCTO_VENTA,
            CANTIDAD: producto.CANT,
            NOMBRE_COMBO: producto.NOMBRE_COMBO,
            NOMBRE: producto.NOMBRE,
            CON: arrCon.map(el => ({ NOMBRE_MODIFI: el.NOMBRE_MODIFI, VARIANTES: JSON.parse(el?.VARIANTES || "[]").map(el => ({ NOMBRE: el.NOMBRE })) })),
            SIN: arrSin.map(el => ({ NOMBRE_MODIFI: el.NOMBRE_MODIFI, VARIANTES: JSON.parse(el?.VARIANTES || "[]").map(el => ({ NOMBRE: el.NOMBRE })) })),
            OBSERVACION: producto.OBSERVACION
          }
        })]
  
        searchReportComandas(dataCabecera.ID_PEDIDO, { ID_TIENDA_IMPRESION: impresora.ID_TIENDA_IMPRESION, PRODUCTOS: arrNewProductos })
      })
    } else {
      MessageUtil("warning", "Advertencia", "No se emitira ninguna comanda ya que ningun producto no cuenta con punto de impresión")
    }

    // comanda = { ID_PEDIDO: dataCabecera.ID_PEDIDO, IMPRESO_TIENDA: arrImpresorasUnicas }
    // searchReportComandas(dataCabecera.ID_PEDIDO, arrImpresorasUnicas[2])
  }
  
  const searchReportComandas = (ID_PEDIDO, TIENDA_IMPRESION) => {
  setLoader(true);
  DownloadUtil.donwloadPost(
    EnvConstants.GET_FW_URL_REPORT() + 'Comandas', 
    {queryId: 436, params: {ID_PEDIDO, TIENDA_IMPRESION}},
    `REPORTE_COMANDAS.pdf`
  ).then( resp => {
    sendProductos()
    setLoader(false)});
  };

  const accessoEliminar = (value) => {
    setOpenModalDelete(value)
    openOptionsAdmin({})
  }

  const searchPreCuenta = (ID_PEDIDO, redirect, isSuccess) => {  
    setLoader(true);
    DownloadUtil.donwloadPost(
      EnvConstants.GET_FW_URL_DOCUMENTO() + 'Documento_Pre_Cuenta', 
      {queryId: 393,
        params: {
          ID_PEDIDO:ID_PEDIDO,
          ID_ESTACION: estacion.ID_ESTACION,
          ID_TURNO: estacion.ID_TURNO,
          ID_TIENDA: dataCabecera.ID_TIENDA,
        }  
      },
      `PRE CUENTA.pdf`)
    .then( resp => {
      if (isSuccess) openOptionsAdmin({});
      getDataCabecera()
      setLoader(false)});
  };

  const handleClickPrecuenta = (idPedido) => {
    const abrirModalAuth = () => {
      setIsHandleClickPrecuenta(true)
      setOpenModalAdmin(true)
    }
    
    setOptionsAuthModal({option: idPedido })

    // VALIDAR SI NO EXISTE ESTACION
    if (!estacion || !estacion.PRECUENTAS) return abrirModalAuth()
    if (isAdmin || (dataCabecera.CONTADOR_REIMPRESIONES < estacion.CANTIDAD_PRECUENTAS || estacion.CANTIDAD_PRECUENTAS_SIN_LIMITE)) {
      searchPreCuenta(idPedido)
    } else {
      MessageUtil("warning", "Advertencia", "Limite de reimpresiones alcanzadas, inicia sesion como administrador para continuar")
      abrirModalAuth()
    }
  }

  useEffect(() => {
    dataCabecera.OBSERVACION && setData({ OBSERVACION: dataCabecera.OBSERVACION || "" })
    dataCabecera?.PEDIDO_PROGRAMADO && setPedidoProgramado(JSON.parse(dataCabecera.PEDIDO_PROGRAMADO)[0])
    setCantidadProductos(dataCabecera.CANTIDAD_ITEMS)
  }, [dataCabecera]); 

  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper sx={{ display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          <Box sx={{ display: multiSelectProduct.length === 0 ? "flex" : "none", flexDirection: "column" }}>
            <Stack
              direction="row"
              alignItems="stretch"
              justifyContent="space-between"
            >
              <Box
                sx={{
                  border: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "20%",
                }}
              >
                {dataCabecera?.NRO_MESA || dataCabecera.PREFIJO}
              </Box>
              <Box
                sx={{
                  border: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                }}
              >
                {ICON.PERSON} {dataCabecera.USUARIO_CREACION}
              </Box>
              <Box
                sx={{
                  border: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "70%",
                }}
              >
                {dataCabecera.CORRELATIVO}
              </Box>
              <Box
                sx={{
                  border: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "50%",
                }}
              >
                <small style={{ textAlign: "center" }}>{dataCabecera.FECHA_REGISTRO}</small>

              </Box>
            </Stack>

            <Stack direction="row" justifyContent="space-between" className={"header-table"}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textTransform: "uppercase"
                }}
              >
                {ICON.ASSIGNMENT} {dataCabecera.NOMBRE_CANAL_VENTA}
              </Box>
              {
                dataCabecera.NOMBRE_CANAL_VENTA === "Salon" &&
                <>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "100%",
                    }}
                  >
                    {ICON.TIMER_OUTLINE} {dataCabecera.TIEMPO || ''}
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "100%",
                    }}
                  >
                    {ICON.GROUP} {dataCabecera.COMENSALES || '0'}
                  </Box>
                </>
              }
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "auto",
                }}
              >
                <Controls.ButtonComponent 
                  title="Editar" 
                  icon={ICON.EDIT} 
                  onClick={editClient} 
                  disabled={pedidoProgramado?.FLG_ENTREGADO || false}
                />
              </Box>
            </Stack>

            <Controls.ButtonComponent
              icon={data.OBSERVACION ? ICON.ASSIGNMENT : ICON.ADD}
              title={data.OBSERVACION ? "OBSERVACIÓN" : "AÑADIR OBSERVACIÓN"}
              className={data.OBSERVACION ? "button-secondary" : "button-blue"}
              disabled={pedidoProgramado?.FLG_ENTREGADO || false}
              onClick={() => setModalObservaciones(true)}
            />
          </Box>

          <Box sx={{ display: multiSelectProduct.length > 0 ? "block css-bg-celeste" : "none" }} className="css-bg-celeste">
              <Typography variant="subtitle1" component="span" sx={{ padding: "0 15px" }}>SELECCIONA PRODUCTO</Typography>
          </Box>

          <TableContainer sx={{ height: 430 }} className="scrollbar-box">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ padding: "5px 16px", width: "20px" }}>Cant.</TableCell>
                  <TableCell sx={{ padding: "5px 16px", width: "160px" }}>Productos</TableCell>
                  <TableCell sx={{ padding: "5px 16px" }}>Subtotal</TableCell>
                  <TableCell sx={{ padding: "5px 16px" }}>Total</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {productos && productos.length > 0 ? (
                  productos.map((el, index) => (
                    <React.Fragment key={index}>
                      {
                        el.ID_TIPO_PRODUCTO_VENTA === 4
                        ? <ProductoCombo el={el} index={index} />
                        : <ProductoDescargaDirecta el={el} index={index} />
                      }
                    </React.Fragment>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      align="center"
                      colSpan={4}
                      sx={{ padding: "5px 16px" }}
                    >
                      Selecciona los productos que deseen tus clientes
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <Stack
            direction="row"
            justifyContent="space-between" 
            alignItems="center"
            sx={{ padding: "0 15px", background: "#EBECFF" }}
          >
            <h2 style={{ margin: "0px" }}>ITEMS: {cantidadProductos}</h2>
            <h2 style={{ margin: "0px" }}>TOTAL: S/{ComponentsUtil.formatMoney(precioPedido.TOTAL) || 0}</h2>
          </Stack>

          <Stack
            direction="row"
            justifyContent="space-between"
            spacing={1}
            sx={{ padding: "5px 0" }}
          >
            <Button disabled={pedidoProgramado?.FLG_ENTREGADO || false} variant="outlined" onClick={() => {
              productos.length === 0 ? alert("No tienes productos guardados para aplicar descuento") : setOpenModal(true)
            }}>
              <Stack direction="column" spacing={0}>
                <span>{ICON.PERCENT}</span>
                <span>DESCTO.</span>
              </Stack>
            </Button>

            {/* <Button variant="outlined" onClick={() => setOpenModal(true)}>
              <Stack direction="column" spacing={0}>
                <span>{ICON.PRINT}</span>
                <span>CUENTA</span>
              </Stack>
            </Button> */}

            <Button disabled={pedidoProgramado?.FLG_ENTREGADO || false} variant="outlined" onClick={() => handleClickPrecuenta(dataCabecera.ID_PEDIDO)}>
              <Stack direction="column" spacing={0}>
                <span>{ICON.PRINT}</span>
                <span>CUENTA</span>
              </Stack>
            </Button>

            <Button disabled={pedidoProgramado?.FLG_ENTREGADO || false} variant="outlined" onClick={() => {
              if (isAdmin) {
                setOpenModalDelete(true) 
              }  else {
                setOptionsAuthModal({option: true})
                setOpenModalAdmin(true)
              }
            }}>
              <Stack direction="column" spacing={0}>
                <span>{ICON.DELETE}</span>
                <span>ELIMINAR</span>
              </Stack>
            </Button>

            {/* <Button variant="outlined" onClick={() => setOpenModalDelete(true)}>
              <Stack direction="column" spacing={0}>
                <span>{ICON.DELETE}</span>
                <span>ELIMINAR</span>
              </Stack>
            </Button> */}

            {/* <Button
              endIcon={ICON.SEND}
              className="button-principal"
              variant="outlined"
              onClick={send}
            >
              ENVIAR
            </Button> */}
            {isCaja ? ( 
              <Button
                disabled={pedidoProgramado?.FLG_ENTREGADO || false}
                endIcon={ICON.SEND}
                className="button-principal"
                variant="outlined"
                onClick={pagarPedido}
                >
                PAGAR
              </Button>
              ) : (
              <>
                {isSend ? (
                  <Button
                    endIcon={ICON.SEND}
                    className="button-principal"
                    variant="outlined"
                    disabled={pedidoProgramado?.FLG_ENTREGADO || false}
                    onClick={() => {
                      pagarPedido()
                    }}
                  >
                    PAGAR
                  </Button>
                ) : (
                  <Button
                    endIcon={ICON.SEND}
                    className="button-principal"
                    variant="outlined"
                    disabled={pedidoProgramado?.FLG_ENTREGADO || false}
                    onClick={() => {
                      if (productos.length === 0) {
                        alert("No tienes productos guardados para que puedas a enviar") 
                      } else { 
                        printComanda()
                      }
                    }}
                  >
                    ENVIAR
                  </Button>
                )}
              </>
              )
            }
          </Stack>

          {openModal && (
            <ModalDSCT openModal={openModal} setOpenModal={setOpenModal} aplicarDescuento={aplicarDescuento} dataCabecera={dataCabecera} />
          )}

          {openModalDelete && (
            <ModalDelete
              openModalDelete={openModalDelete}
              setOpenModalDelete={setOpenModalDelete}
              multiSelectProduct={multiSelectProduct}
              setMultiSelectProduct={setMultiSelectProduct}
              eliminarMultiProductos={eliminarMultiProductos}
            />
          )}
        </React.Fragment>
      </Paper>
      {openTeclado &&
      <TecladoNumerico 
        openModalTecladoNumerico={openTeclado}
        setOpenModalTecladoNumerico={setOpenTeclado}
        formNumeric={form}
        setFormNumeric={setForm}
        nameInputNumeric={nameInputNumeric}
        setNameInputNumeric={setNameInputNumeric}
        handleClickEnter={handleClickEnterNumeric}
      />}

      {confirmUngroup &&
        <ConfirmUngroup 
          handleOpen={confirmUngroup}
          handleClose={handleClose}
          productUngroup={productUngroup}
          actualizarProducto={actualizarProducto}
      />}

      {modalEditClient &&
        <ModalEditClientes
          modalEditClient={modalEditClient}
          setModalEditClient={setModalEditClient}
          dataCabecera={dataCabecera}
          updateCanalVenta={updateCanalVenta}
        />
      }

      {modalObservaciones && 
        <ModalObservacion 
          openModal={modalObservaciones}
          setOpenModal={setModalObservaciones} 
          productSelect={productSelect}
          setProductSelect={setProductSelect}
          data={data}
          setData={setData}
          handleInputFormChange={handleInputFormChange}
          actualizarPedido={actualizarPedido}
          dataCabecera={dataCabecera}
        />
      }

      { modalElegirMesaSalon &&
        <ModalElegirMesa 
          handleOpen={modalElegirMesaSalon} 
          handleClose={() => setModalElegirMesaSalon(false)}
          dataCabecera={dataCabecera}
          updateCanalVenta={updateCanalVenta} 
          // params={mesaSelect} 
          // addMesa={e => addMesa(e)}
        />
      }

      {openModalAdmin && (
        <AccesoAdminModal 
          openModal={openModalAdmin} 
          setOpenModal={setOpenModalAdmin} 
          options={optionsAuthModal} 
          callback={isHandleClickPrecuenta ? searchPreCuenta : accessoEliminar}
        />
      )}
    </Grid>
  );
}

const ModalObservacion = ({
  openModal,
  setOpenModal,
  productSelect,
  setProductSelect,
  data,
  setData,
  handleInputFormChange,
  actualizarPedido,
  dataCabecera
}) => {
  const {
    nameInputFocus,
    setNameInputFocus,
    handleInputTeclado,
    dataForm,
    setDataForm,
  } = useFormTeclado(data, true, {
    name: "[data-products]",
    table: useRef(null),
  });

  const textarea = {
    background: "#EBECFF",
    border: "none",
    outline: "none",
    width: "100%",
    padding: "15px",
    fontSize: "18px",
    fontFamily: "'Roboto', 'Helvetica', 'Arial' sans-serif",
  }

  const guardarObservacion = () => {
    setData(dataForm)
    setOpenModal(false)
    dataCabecera.OBSERVACION = dataForm.OBSERVACION
    actualizarPedido(dataCabecera)
  }

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xl"
    >
      <Grid container>
        <Grid item xs={12}>
          <h2 style={{ textAlign: "center" }}>OBSERVACIÓN DE LA ORDEN</h2>
          <textarea 
            placeholder="Ingresa aquí alguna observación para la Orden"
            name="OBSERVACION"
            value={dataForm.OBSERVACION}
            onChange={handleInputFormChange}
            onClick={() => handleInputTeclado("OBSERVACION")}
            style={textarea}
          />
        </Grid>

        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="CANCELAR"
              className={"button-secondary"}
              onClick={() => setOpenModal(false)}
            />
            <Controls.ButtonComponent
              title="CONFIRMAR"
              className={"button-principal"}
              onClick={guardarObservacion}
            />
          </Stack>
        </Grid>
      </Grid>

      <br />

      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={dataForm}
          setForm={setDataForm}
        />
      )}
    </Controls.ModalComponent>
  );
};

const ConfirmUngroup = ({ handleClose, handleOpen, productUngroup, actualizarProducto }) => {
  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={handleOpen}
        fullWidth={true}
        maxWidth={"sm"}
      >
        <Box style={{ width: '95%', height: '20px', margin: '10px auto', position: 'relative' }} >
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: 'absolute',
              right: '-10px',
              top: '-10px',
              color: "#070942",
            }}
          >
            {ICON.CLOSE}
          </IconButton>
        </Box>
        <DialogContent>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <React.Fragment>
              <Box style={{ textAlign: 'center', margin: 'auto', marginBottom: '20px', width: '434px' }}>
                <Typography style={{ fontSize: '32px', marginBottom: '20px' }} color="initial">¿Deseas desagrupar?</Typography>
                <Typography style={{ fontSize: '24px' }} color="initial">Se crearán tarjetas independientes de cada uno</Typography>
              </Box>
            </React.Fragment>
          </Grid>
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
                className={"button-secondary"}
                variant="contained"
                onClick={() => {
                  handleClose();
                }}
              >
                CANCELAR
              </Button>
              <Button
                className={"button-blue"}
                style= {{ color: '#070942' }}
                variant="contained"
                onClick={() => {
                  handleClose();
                  productUngroup();
                }}
              >
                Confirmar
              </Button>
            </Stack>
          </DialogActions>
        </DialogContent>  
      </BootstrapDialog>
    </>
  )
};

const ModalDSCT = ({ openModal, setOpenModal, aplicarDescuento, dataCabecera }) => {
  const {setLoader} = useContext(Context);
  const [dataDescuento, setDataDescuento] = useState([]);

  const [form, setForm] = useState({ SEARCH_DESCTO: "" });
  const {
    nameInputFocus,
    setNameInputFocus,
    resetNameInput,
    handleInputTeclado,
    dataForm,
    setDataForm,
    tableRef,
    nameElementsScroll,
    dataElementSelect,
    setDataElementSelect,
    handleClickCard
  } = useFormTeclado(form, true, {
    name: "[data-dscto]",
    table: useRef(null),
  });

  const getDescuentos = () => {
    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 374,
      params: { NOMBRE_DESCUENTO: dataForm.SEARCH_DESCTO },
      fnOk: (resp) => {
        setDataDescuento(resp.dataList || [])
        setLoader(false)
        resetNameInput()

        let desctoIngresado = resp.dataList.filter(el => el.ID_PEDIDOS_DESCUENTOS === dataCabecera.ID_PEDIDOS_DESCUENTOS)
        setDataElementSelect(desctoIngresado[0])
      }
    });  
  }

  const handleClickSelect = () => {
    aplicarDescuento({
      DESCUENTO: dataElementSelect ? dataElementSelect.DESCUENTO : 0,
      ID_PEDIDOS_DESCUENTOS: dataElementSelect ? dataElementSelect.ID_PEDIDOS_DESCUENTOS : null, 
    })
    setOpenModal(false);
  };

  useEffect(() => {
    getDescuentos()
  }, [])
  
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>INGRESA DESCUENTO</h2>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            name="SEARCH_DESCTO"
            value={dataForm.SEARCH_DESCTO}
            icon={ICON.SEARCH}
            onClick={() => handleInputTeclado("SEARCH_DESCTO")}
            onClickIcon={getDescuentos}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer
            sx={{ height: 280 }}
            ref={tableRef}
            className="scrollbar-box"
          >
            <Table>
              <TableBody>
                {dataDescuento &&
                  dataDescuento.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell
                        sx={{ padding: "2px 0", position: "relative" }}
                        onClick={() => handleClickCard(el, true)}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          spacing={3}
                          data-dscto={JSON.stringify(el)}
                          className={
                            dataElementSelect && dataElementSelect === el
                              ? "elementSelect"
                              : ""
                          }
                          sx={{
                            padding: "5px 15px",
                            border: "solid 1px #ccc",
                            borderRadius: "5px",
                            position: "relative",
                            zIndex: "100",
                          }}
                        >
                          <span>{el.NOMBRE_DESCUENTO}</span>

                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={3}
                          >
                            <Box>{ComponentsUtil.formatMoney(el.DESCUENTO)} %</Box>
                            <Controls.ButtonIconComponent
                              icon={ICON.INFO}
                              title={el.DESCRIPCION_DESCUENTO}
                            />
                          </Stack>
                        </Stack>
                        {/* <input type="text" style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", zIndex: "1" }} data-id={`descuento_${index}`} /> */}
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

        <br />

        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="CANCELAR"
              className={"button-secondary"}
              onClick={() => setOpenModal(false)}
            />
            <Controls.ButtonComponent
              title="CONFIRMAR"
              className={"button-principal"}
              onClick={() => {
                handleClickSelect()
                setOpenModal(false)
              }}
            />
          </Stack>
        </Grid>
      </Grid>

      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={dataForm}
          setForm={setDataForm}
          nameElementsScroll={nameElementsScroll}
          tableOverflow={tableRef}
          dataElementSelect={dataElementSelect}
          setDataElementSelect={setDataElementSelect}
        />
      )}
    </Controls.ModalComponent>
  );
};

const ModalDelete = ({ openModalDelete, setOpenModalDelete, multiSelectProduct, setMultiSelectProduct, eliminarMultiProductos }) => {
  const [openModalMotivo, setOpenModalMotivo] = useState();
  const handleModalMotivo = () => {
    setOpenModalMotivo(true);
  };

  return (
    <Controls.ModalComponent
      handleOpen={openModalDelete}
      handleClose={() => setOpenModalDelete(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        {multiSelectProduct.length === 0
          ? <h3 style={{ textAlign: "center" }}> ¿Desea eliminar toda la orden? </h3>
          : <h3 style={{ textAlign: "center" }}> ¿Desea eliminar {multiSelectProduct.length} {multiSelectProduct.length === 1 ? "producto seleccionado" : "productos seleccionados"}? </h3>
        }

        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="CANCELAR"
              className={"button-secondary"}
              onClick={() => setOpenModalDelete(false)}
            />
            <Controls.ButtonComponent
              title="CONFIRMAR"
              className={"button-principal"}
              onClick={handleModalMotivo}
            />
          </Stack>
        </Grid>

        {openModalMotivo && (
          <ModalDeleteMotivo
            openModalDelete={openModalDelete}
            setOpenModalDelete={setOpenModalDelete}
            openModalMotivo={openModalMotivo}
            setOpenModalMotivo={setOpenModalMotivo}
            multiSelectProduct={multiSelectProduct}
            eliminarMultiProductos={eliminarMultiProductos}
            setMultiSelectProduct={setMultiSelectProduct}
          />
        )}
      </Grid>
    </Controls.ModalComponent>
  );
};

const ModalDeleteMotivo = ({
  setOpenModalDelete,
  openModalMotivo,
  setOpenModalMotivo,
  multiSelectProduct,
  eliminarMultiProductos,
  setMultiSelectProduct
}) => {
  const closeModal = () => {
    setOpenModalDelete(false);
    setOpenModalMotivo(false);
  };

  const {setLoader} = useContext(Context);
  const [form, setForm] = useState({ SEARCH_MOTIVO_DELETE: "" });
  const [dataMotivo, setDataMotivo] = useState([])

  const {
    nameInputFocus,
    setNameInputFocus,
    resetNameInput,
    handleInputTeclado,
    dataForm,
    setDataForm,
    tableRef,
    nameElementsScroll,
    dataElementSelect,
    setDataElementSelect,
    handleClickCard
  } = useFormTeclado(form, true, {
    name: "[data-motivo]",
    table: useRef(null),
  });

  const eliminarProductos = () => {
    if (Object.entries(dataElementSelect).length === 0) return alert("Selecciona un motivo");
    eliminarMultiProductos(multiSelectProduct, dataElementSelect)
    setMultiSelectProduct([])
    closeModal()
  }

  const getMotivoEliminacion = () => {
    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 77,
      params: { DESCRIPCION: '', ID_TIPO_FILTRO: 2, FLG_ESTADO: 1 },
      fnOk: (resp) => {
        setLoader(false)
        setDataMotivo(resp.dataList)
      }
    });  
  }

  useEffect(() => {
    getMotivoEliminacion()
  }, [])

  return (
    <Controls.ModalComponent
      handleOpen={openModalMotivo}
      handleClose={() => setOpenModalMotivo(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>INGRESA MOTIVO DE ELIMINACIÓN</h2>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            name="SEARCH_MOTIVO_DELETE"
            value={dataForm.SEARCH_MOTIVO_DELETE}
            icon={ICON.SEARCH}
            onClick={() => handleInputTeclado("SEARCH_MOTIVO_DELETE")}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer sx={{ height: 200 }}>
            <Table>
              <TableBody ref={tableRef}>
                {dataMotivo &&
                  dataMotivo.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell 
                        sx={{ padding: "2px", position: "relative" }}
                        onClick={() => handleClickCard(el)}>
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          spacing={3}
                          data-motivo
                          className={dataElementSelect && dataElementSelect === el ? "card-azul" : ""}
                          sx={{
                            padding: "5px 15px",
                            border: "solid 1px #ccc",
                            borderRadius: "5px",
                          }}
                        >
                          <span>{el.DESCRIPCION}</span>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

        <br />

        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="CANCELAR"
              className={"button-secondary"}
              onClick={closeModal}
            />
            <Controls.ButtonComponent
              title="CONFIRMAR"
              className={"button-principal"}
              onClick={eliminarProductos}
            />
          </Stack>
        </Grid>
      </Grid>

      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={dataForm}
          setForm={setDataForm}
          nameElementsScroll={nameElementsScroll}
          tableOverflow={tableRef}
          dataElementSelect={dataElementSelect}
          setDataElementSelect={setDataElementSelect}
        />
      )}
    </Controls.ModalComponent>
  );
};

const ModalEditClientes = ({ modalEditClient, setModalEditClient, dataCabecera, updateCanalVenta }) => {
  const { setLoader } = useContext(Context);

  const [canal, setCanal] = useState(dataCabecera.ID_CANAL_VENTA);

  const handleChange = ({target}) => {
    setCanal(target.value);
  };

  return(
    <Controls.ModalComponent
      handleOpen={modalEditClient}
      handleClose={() => setModalEditClient(false)}
      maxWidth="xs"
      addClass={"tecladoTitle"}
    >
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="subtitle1" component="b">Selecciona Canal de Venta</Typography>
        </Grid>

        <Grid item xs={12}>
          <Controls.SelectComponent label="Selecione" list={JSON.parse(dataCabecera.LIST_CANAL_VENTA)} onChange={handleChange} value={canal} />
        </Grid>
        
        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="Cancelar"
              className={"button-secondary"}
              onClick={() => setModalEditClient(false)}
            />
            <Controls.ButtonComponent
              title="Confirmar"
              className={"button-principal"}
              onClick={() => {
                updateCanalVenta({ ID_CANAL_VENTA: canal })
                setModalEditClient(false)
              }}
            />
          </Stack>
        </Grid>
      </Grid>
      <br />
    </Controls.ModalComponent>
  )
}

const ModalElegirMesa = ({handleOpen, handleClose, dataCabecera, updateCanalVenta}) => {
  const [ data, setData ] = useState({ID_CANAL_VENTA: 1, CANTIDAD_CLIENTES: dataCabecera.COMENSALES});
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
    updateCanalVenta(data)
    handleClose()
  }

  useEffect(() => {
      loadCanalVenta();
  }, [])

  return (
    <Controls.ModalComponent maxWidth="xs" title={dataCabecera.ID_CANAL_VENTA === 1 ? `Elegiste la Mesa ${dataCabecera.NRO_MESA}` : ""} handleOpen={handleOpen} handleClose={handleClose}>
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