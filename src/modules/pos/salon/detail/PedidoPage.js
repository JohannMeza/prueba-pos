import React, { memo, useRef, useEffect, useState, useContext } from "react";
import {
  Box,
  Grid,
  Paper,
  Stack,
  TableContainer,
  Table,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  Typography,
  Button,
  Card,
  IconButton,
  DialogContent,
  DialogActions,
} from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TomaPedido from "../../components/TomaPedido";
import CategorySubcategory from "../../components/CategorySubcategory";
import ModificadoresVariantes from "../../components/ModificadoresVariantes";
import { FooterComponent } from "../admin/FooterComponent";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import { useHistory } from "react-router";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { MessageUtil } from "../../../../util/MessageUtil";
import { EnvConstants } from "../../../../EnvConstants";
import { Context } from "../../../../framework/layout/ContainerLayout";
import { useParams } from "react-router-dom";
import Controls from "../../../../framework/components/Controls";
import TecladoAlfanumerico from "../../components/TecladoAlfanumerico";
import { useFormTeclado } from "../../../../hooks/useFormTeclado";
import { useFormValidation } from "../../../../hooks/useFormValidation";
import TecladoNumerico from "../../components/TecladoNumerico";
import { ComponentsUtil } from "../../../../util/ComponentsUtil";
import { frontPath } from "../../../../constants/path";
import useAdminContext from "../../../../hooks/useAdminContext";
import { BootstrapDialog } from "../../../../framework/components/form/modal/ModalComponent";

export const PedidoPage = memo(() => {
  const [productos, setProductos] = useState([]);
  const [productSelect, setProductSelect] = useState(null);
  const [dataCabecera, setDataCabecera] = useState({});
  const { push, goBack } = useHistory();
  const { setLoader } = useContext(Context);
  const { id } = useParams();
  const [precioPedido, setPrecioPedido] = useState({ SUBTOTAL: 0, TOTAL: 0 });
  const [isSend, setIsSend] = useState(null);

  // VARIABLES DE COMBO
  const [comboSelect, setComboSelect] = useState(null);
  const [isGrupoSelect, setIsGrupoSelect] = useState(null);
  const [comboProductSelect, setComboProductSelect] = useState(null);
  const [listProductsSelect, setListProductsSelect] = useState([]);
  const [listModificadores, setListModificadores] = useState([]);
  const [listVariantes, setListVariantes] = useState([]);
  const [todosProductos, setTodosProductos] = useState([]);
  const [precioCombo, setPrecioCombo] = useState({
    TOTAL_COMBO: 0,
    TOTAL_ORDEN: 0,
  });
  const [cantidadProductsCombo, setCantidadProductsCombo] = useState(0);
  const [modificadorSelect, setModificadorSelect] = useState(null);

  // VARIABLES DE LA SEPARACION DE CUENTAS
  const { 
    optionsAdmin,
    dataLocalContext,
    setDataLocalContext,
    closeOptionsAdmin,
  } = useAdminContext();
  const [isSeparacionCuentas, setIsSeparacionCuentas] = useState(true);
  const [pedidoVisible, setPedidoVisible] = useState({});
  const [isConfirmarSeparacion, setIsConfirmarSeparacion] = useState(false)
  const { openOptionsAdmin } = useAdminContext();
  // ESTACION
  const estacion = JSON.parse(localStorage.getItem("Estacion") || "{}");

  // #### VALORES QUE CAMBIA POR MODULO ####
  const toggleDrawer = () => {
    setDataLocalContext(null)
    closeOptionsAdmin();
    goBack();
  };

  const pagarPedido = () =>
    push(`${frontPath.SALON_ADMIN}`);

  const headerBar = (
    <Stack
      spacing={2}
      justifyContent="center"
      alignItems="center"
      direction="row"
    >
      <Box
        sx={{
          width: "58px",
          height: "40px",
          borderRadius: "10px",
          textAlign: "center",
          alignItems: "center",
          pt: 1,
          backgroundColor: "white",
          color: "#00011F",
        }}
        onClick={toggleDrawer}
      >
        {" "}
        {ICON.BACK}{" "}
      </Box>
      <Box sx={{ textTransform: "uppercase" }}>
        {dataCabecera.NOMBRE_CANAL_VENTA}
      </Box>
    </Stack>
  );
  // #### VALORES QUE CAMBIA POR MODULO ####

  const agregarModificadores = (productosAñadidos = productos) => {
    try {
      if (productosAñadidos.length !== 0) {
        let arrProducts = productosAñadidos;
        arrProducts.forEach((product) => {
          if (
            product.MODIFICADORES_ADD &&
            product.PRODUCTO_VENTA === "Descarga por Receta"
          ) {
            product.MODIFICADORES = JSON.parse(product.MODIFICADORES_ADD);

            product.MODIFICADORES.forEach((modificador) => {
              modificador.VARIANTES = JSON.parse(modificador.VARIANTES);
            });
          }
          if (product.MODIFICADORES_ADD && product.PRODUCTO_VENTA === "Combo") {
            product.COMBOS_ADD =
              typeof product.COMBOS_ADD === "string"
                ? JSON.parse(product?.COMBOS_ADD || "[]")
                : product?.COMBOS_ADD || [];
            product?.COMBOS_ADD.forEach((producto_combo) => {
              if (product.MODIFICADORES_ADD) {
                producto_combo.MODIFICADORES =
                  typeof producto_combo.MODIFICADORES === "string"
                    ? JSON.parse(producto_combo.MODIFICADORES)
                    : producto_combo.MODIFICADORES;
                producto_combo?.MODIFICADORES &&
                  producto_combo.MODIFICADORES.forEach((modificador) => {
                    modificador.VARIANTES =
                      typeof modificador.VARIANTES === "string"
                        ? JSON.parse(modificador.VARIANTES) || []
                        : modificador.VARIANTES;
                    producto_combo.MODIFICADORES_ADD?.forEach(
                      (modificador_add) => {
                        if (
                          modificador.ID_MODIFICADOR ===
                          modificador_add.ID_MODIFICADOR
                        ) {
                          modificador.VARIANTES_SELECT =
                            JSON.parse(modificador_add.VARIANTES) || [];
                          modificador.VARIANTES.forEach((variante_all) => {
                            JSON.parse(
                              modificador_add.VARIANTES || "[]"
                            ).forEach((variante_add) => {
                              if (
                                variante_all.ID_VARIANTE ===
                                variante_add.ID_VARIANTE
                              ) {
                                variante_all = variante_add;
                              }
                            });
                          });
                        }
                      }
                    );
                  });
              }
            });
          }
        });
        setProductos([...arrProducts]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const calcularPrecioVariantes = () => {
    let suma = 0;

    productSelect.MODIFICADORES &&
      productSelect.MODIFICADORES.forEach((modificador) => {
        modificador.VARIANTES &&
          modificador.VARIANTES.forEach((variante) => {
            suma += variante.PRECIO;
          });
      });

    console.log(suma);
    return suma;
  };

  const getDataCabecera = () => {
    if (!estacion.ID_ESTACION || typeof estacion === "string")
      return alert("No hay estacion");

    // setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 351,
      params: { ID_PEDIDO: id },
      fnOk: (resp) => {
        let idTienda = estacion.ID_TIENDA;
        setDataCabecera({ ...resp.dataObject, ID_TIENDA: idTienda });
        setPrecioPedido({
          SUBTOTAL: resp.dataObject.SUB_TOTAL,
          TOTAL: resp.dataObject.TOTAL,
        });
        getProductos(resp.dataObject.ID_CANAL_VENTA, idTienda);
        delete dataCabecera.PRODUCTOS;
        if (!estacion) return alert("No hay Estacion");
        // setLoader(false);
      },
    });
  };

  const getProductos = (
    idCanalVenta = dataCabecera.ID_CANAL_VENTA,
    idTienda = dataCabecera.ID_TIENDA
  ) => {
    // setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 369,
      params: {
        ID_PEDIDO: id,
        ID_CANAL_VENTA: idCanalVenta,
        ID_TIENDA: idTienda,
      },
      fnOk: (resp) => {
        setProductos(resp.dataList || []);
        setIsSend(
          Array.from(resp.dataList, (el) => el.FLG_ENVIADO === true).includes(
            false
          )
            ? false
            : true
        );
        agregarModificadores(resp.dataList);
        // setLoader(false);
      },
    });
  };

  const deleteProducto = (event, product) => {
    event.stopPropagation();

    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 355,
      params: {
        ID_PEDIDO: dataCabecera.ID_PEDIDO,
        ID_PEDIDO_PRODUCTO: product.ID_PEDIDO_PRODUCTO,
      },
      fnOk: (resp) => {
        getDataCabecera();
        setIsGrupoSelect(false);
        setProductSelect(null);
        setLoader(false);
        MessageUtil("success", "En hora buena!!", resp.message);
      },
    });
  };

  const eliminarMultiProductos = (multiProductos, eliminacionMotivo) => {
    let arrProductosDelete = [];
    multiProductos.forEach(
      (el, index) => (arrProductosDelete[index] = { ID_PEDIDO_PRODUCTO: el })
    );
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 360,
      params: {
        ID_PRODUCTOS: arrProductosDelete,
        ID_ORDEN: multiProductos.length === 0 ? true : null,
        ID_PEDIDO: dataCabecera.ID_PEDIDO,
        ID_CANAL_VENTA: estacion.ID_CANAL_VENTA
      },
      fnOk: (resp) => {
        if (multiProductos.length === 0) {
          push(frontPath.SALON_ADMIN);
        } else {
          getDataCabecera();
        }
        setLoader(false);
        MessageUtil("success", "En hora buena!!", resp.message);
      },
    });
  };

  const guardarProducto = (product) => {
    let suma_precios = 0;
    product.ID_TIPO_PRODUCTO_VENTA === 4 &&
      JSON.parse(product.COMBO_PRODUCTO || '[]').forEach((el) => {
        suma_precios += el.AUMENTO_VALOR_COMBO ? el.PRECIO : 0;
      });

    let saveProduct = {
      ID_PEDIDO: dataCabecera.ID_PEDIDO,
      ID_DETALLE: 0,
      ID_PRODUCTO: product.ID_PRODUCTO,
      NOMBRE: product.NOMBRE,
      CANTIDAD: product.CANT || 1,
      FLG_DESCUENTO: product.FLG_DESCUENTO,
      PRECIO:
        product.ID_TIPO_PRODUCTO_VENTA === 4
          ? suma_precios + product.PRECIO
          : product.PRECIO || 0,
      SUB_TOTAL:
        product.ID_TIPO_PRODUCTO_VENTA === 4
          ? suma_precios + product.PRECIO
          : product.PRECIO || 0,
      TOTAL:
        product.ID_TIPO_PRODUCTO_VENTA === 4
          ? suma_precios + product.PRECIO
          : product.PRECIO || 0,
      OBSERVACION: product.OBSERVACION || "",
      ID_TIPO_PRODUCTO: 1,
      MODIFICADORES: product.MODIFICADORES || [],
      COMBO_PRODUCTO:
        product.COMBO_PRODUCTO && JSON.parse(product.COMBO_PRODUCTO),
    };

    // setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 354,
      params: { ...saveProduct },
      fnOk: (resp) => {
        getDataCabecera();
        // setLoader(false);
        // MessageUtil("success", "En hora buena!!", resp.message);
      },
      fnError: (err) => {
        console.log(err);
      },
    });
  };

  const actualizarProducto = (
    product = JSON.parse(JSON.stringify(productos[productSelect.index])),
    cantidad = null
  ) => {
    let variantes = [];
    let modificadores = [];
    let SIN = [];
    let subtotal_variante = 0;

    product.MODIFICADORES &&
      product.MODIFICADORES.forEach((modificador) => {
        if (!modificador.CANTIDAD) return;

        modificador.ID_PRODUCTO = product.ID_PRODUCTO;
        if (modificador.INCRE_DISM !== "1") modificadores.push(modificador);

        modificador.VARIANTES.forEach((variante) => {
          variante.ID_MODIFICADOR = modificador.ID_MODIFICADOR;
          variante.CANTIDAD = modificador.CANTIDAD[variante.ID_VARIANTE];
          variante.ID_PRODUCTO_PADRE = product.ID_PRODUCTO;
          variante.PRODUCTOS_COMPOSION_VARIANTE =
            variante.COMPOSICION_VARIANTE &&
            typeof variante.COMPOSICION_VARIANTE === "string"
              ? JSON.parse(variante.COMPOSICION_VARIANTE)
              : variante.COMPOSICION_VARIANTE;
          variante.ID_VARIANTE ? variantes.push(variante) : SIN.push(variante);
        });
      });

    variantes.forEach((variante) => {
      // calcular el subtotal
      subtotal_variante += variante.PRECIO * variante.CANTIDAD;
    });
    console.log(
      subtotal_variante + product.PRECIO_BASE,
      cantidad || parseInt(product.CANT) || 1
    );
    let updateProduct = {
      ID_PEDIDO: dataCabecera.ID_PEDIDO,
      ID_PEDIDO_PRODUCTO: product.ID_PEDIDO_PRODUCTO,
      INGREDIENTES:
        product.CONFIGURACION_VENTA !== "Sin Configuracion de venta"
          ? JSON.parse(product.CONFIGURACION_VENTA)
          : [],
      MODIFICADORES: modificadores,
      SIN: SIN,
      VARIANTES: variantes,
      CANTIDAD: cantidad || parseInt(product.CANT) || 1,
      OBSERVACION: product.OBSERVACION || "",
      SUBTOTAL: subtotal_variante + product.PRECIO_BASE,
      TOTAL:
        (subtotal_variante + product.PRECIO_BASE) *
        (cantidad || parseInt(product.CANT) || 1),
    };
    console.log(updateProduct);
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 363,
      params: { ...updateProduct },
      fnOk: (resp) => {
        getDataCabecera();
        agregarModificadores();
        setProductSelect(null);
        setLoader(false);
        MessageUtil("success", "En hora buena!!", resp.message);
      },
    });
  };

  const actualizarCantProducto = (product, cantidad = 1) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 382,
      params: {
        CANTIDAD: cantidad,
        ID_PEDIDO: product.ID_PEDIDO,
        ID_PEDIDO_PRODUCTO: product.ID_PEDIDO_PRODUCTO,
      },
      fnOk: (resp) => {
        getDataCabecera();
        setLoader(false);
        setProductSelect(null)
        MessageUtil("success", "En hora buena!!", resp.message);
      },
    });
  };

  const actualizarPedido = (data = dataCabecera) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 375,
      params: {
        OBSERVACION: data.OBSERVACION,
        TOTAL: data.TOTAL,
        SUB_TOTAL: data.SUB_TOTAL,
        IGV: data.IGV,
        ID_PEDIDO: data.ID_PEDIDO,
      },
      fnOk: (resp) => {
        MessageUtil("success", "En hora buena!!", resp.message);
        getDataCabecera();
        setLoader(false);
      },
    });
  };

  const desagruparProductos = (beforeProduct, productsDesagrupados) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 364,
      params: {
        ID_PEDIDO: dataCabecera.ID_PEDIDO,
        ID_PEDIDO_PRODUCTO: beforeProduct.ID_PEDIDO_PRODUCTO,
        PRODUCTOS_DESAGRUPADOS: productsDesagrupados,
      },
      fnOk: (resp) => {
        getDataCabecera();
        setLoader(false);
      },
    });
  };

  const updateCanalVenta = ({ CANTIDAD_CLIENTES, ID_CANAL_VENTA }) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 357,
      params: {
        ID_PEDIDO: dataCabecera.ID_PEDIDO,
        ID_ASIGNACION_MESAS: dataCabecera.ID_ASIGNACION_MESAS,
        ID_CANAL_VENTA: ID_CANAL_VENTA,
        CANTIDAD_CLIENTES: CANTIDAD_CLIENTES,
      },
      fnOk: (resp) => {
        setLoader(false);
        if (resp.error) {
          let { type, title, message } = JSON.parse(resp.error);
          return MessageUtil(type, title, message);
        }

        getDataCabecera();
        MessageUtil("success", "En Hora Buena!!!", resp.message);
      },
    });
  };

  const sendProductos = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 358,
      params: { ID_PEDIDO: dataCabecera.ID_PEDIDO },
      fnOk: (resp) => {
        setLoader(false);
        getProductos();
        setProductSelect(null);
        MessageUtil("success", "En Hora Buena!!!", resp.message);
      },
    });
  };

  const actualizarEstadoPedido = (idEstadoPedido) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 362,
      params: {
        ID_PEDIDO: dataCabecera.ID_PEDIDO,
        ID_ESTADO_PEDIDO: idEstadoPedido,
      },
      fnOk: (resp) => {
        setLoader(false);
        MessageUtil("success", "En Hora Buena!!!", resp.message);
      },
    });
  };

  const aplicarDescuento = ({ DESCUENTO = 0, ID_PEDIDOS_DESCUENTOS }) => {
    setLoader(true);

    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 361,
      params: {
        ID_PEDIDO: dataCabecera.ID_PEDIDO,
        ID_CANAL_VENTA: dataCabecera.ID_CANAL_VENTA,
        ID_TIENDA: dataCabecera.ID_TIENDA,
        DESCUENTO,
        ID_PEDIDOS_DESCUENTOS,
      },
      fnOk: (resp) => {
        MessageUtil("success", "En hora buena!!", resp.message);
        getDataCabecera();
        setLoader(false);
      },
    });
  };

  // LOGICA DEL COMBO
  const validarIngresoCantidad = (
    el,
    cant = 0,
    listProducts = listProductsSelect
  ) => {
    if (listProductsSelect.length === 0) return true;

    /**
     * VALIDA A LA CANTIDAD MAXIMA QUE SE PUEDA
     * INGRESAR POR COMBO
     */

    let arrCantProducts = Array.from(
      listProducts,
      (el) => parseInt(el.CANT) || 1
    );
    let sumaCantProducts =
      arrCantProducts.reduce((accumulator, curr) => accumulator + curr) +
      parseInt(cant) -
      (el.CANT || 1);
    if (sumaCantProducts > productSelect.MAXIMO_UNIDADES_COMBO) {
      MessageUtil("warning", "Advertencia!!!", "Cantidad maxima alcanzada");
      return false;
    }

    /**
     * VALIDA A LA CANTIDAD MAXIMA DE CADA PRODUCTO
     */

    if (el.CANTIDAD_PERMITIDA < cant) {
      MessageUtil(
        "warning",
        "Advertencia!!!",
        "No puedes exceder a la limite del producto"
      );
      return false;
    }

    /**
     * VALIDA A LA CANTIDAD LIMITE DE CADA PRODUCTO
     * SE ACTIVA AL CAMBIAR LA CANTIDAD DE PRODUCTO
     */

    let arrProductsValid = listProducts.filter(
      (product) =>
        product.ID_PRODUCTO_COMBO_GRUPO === el.ID_PRODUCTO_COMBO_GRUPO &&
        product.ID_PRODUCTO === el.ID_PRODUCTO
    );
    arrCantProducts = Array.from(
      arrProductsValid,
      (el) => parseInt(el.CANT) || 1
    );
    sumaCantProducts =
      arrCantProducts.length !== 0 &&
      (arrCantProducts.reduce((accumulator, curr) => accumulator + curr) +
        parseInt(cant) -
        el.CANT ||
        1);

    if (el.CANTIDAD_PERMITIDA < sumaCantProducts) {
      MessageUtil(
        "warning",
        "Advertencia!!!",
        "Cantidad permitida alcanzada por producto"
      );
      return false;
    }

    return true;
  };

  const validarIngresoCombo = (el, listProducts = listProductsSelect) => {
    /**
     * VALIDA A LA CANTIDAD MAXIMA QUE SE PUEDA
     * INGRESAR POR COMBO
     */

    let arrCantProducts = Array.from(
      listProducts,
      (el) => parseInt(el.CANT) || 1
    );
    let sumaCantProducts =
      arrCantProducts.length !== 0 &&
      arrCantProducts.reduce((accumulator, curr) => accumulator + curr);
    if (sumaCantProducts > productSelect.MAXIMO_UNIDADES_COMBO) {
      MessageUtil("warning", "Advertencia!!!", "Cantidad maxima alcanzada");
      return false;
    }

    /**
     * VALIDA A LA CANTIDAD LIMITE DE CADA PRODUCTO
     * SE ACTIVA AL CAMBIAR LA CANTIDAD DE PRODUCTO
     */

    let arrProductsValid = listProducts.filter(
      (product) =>
        product.ID_PRODUCTO_COMBO_GRUPO === el.ID_PRODUCTO_COMBO_GRUPO &&
        product.ID_PRODUCTO === el.ID_PRODUCTO
    );
    arrCantProducts = Array.from(
      arrProductsValid,
      (el) => parseInt(el.CANT) || 1
    );
    sumaCantProducts =
      arrCantProducts.length !== 0 &&
      arrCantProducts.reduce((accumulator, curr) => accumulator + curr);

    if (el.CANTIDAD_PERMITIDA < sumaCantProducts) {
      MessageUtil(
        "warning",
        "Advertencia!!!",
        "Cantidad permitida alcanzada por producto"
      );
      return false;
    }

    return true;
  };

  const salirCombo = () => {
    setComboSelect(false);
    setComboProductSelect(null);
    setListProductsSelect([]);
    setIsGrupoSelect(false);
    setModificadorSelect(null);
    setProductSelect(null);
    setPrecioCombo({ TOTAL_COMBO: 0, TOTAL_ORDEN: 0 });
  };

  const guardarCombo = () => {
    try {
      let productosCombo = [];
      // productos[productSelect.index].PRODUCTOS_COMBO = listProductsSelect
      productos[productSelect.index].TOTAL_COMBO = precioCombo.TOTAL_COMBO;
      productos[productSelect.index].TOTAL_ORDEN = precioCombo.TOTAL_ORDEN;
      productosCombo = JSON.parse(JSON.stringify(listProductsSelect));
      productosCombo.forEach((combo) => {
        let variantes = [];
        let subtotal = 0;
        let modificadores = [];
        let SIN = [];
        combo.MODIFICADORES &&
          combo.MODIFICADORES !== "Sin Modificadores" &&
          (typeof combo.MODIFICADORES === "string"
            ? JSON.parse(combo.MODIFICADORES)
            : combo.MODIFICADORES
          ).forEach((modificador) => {
            delete modificador.ALL_VARIANTES;
            delete modificador.CANT_INGRESADA;
            delete modificador.VARIANTES;
            delete modificador.VARIANTES_OBLIGATORIAS;
  
            if (modificador.INCRE_DISM !== 1) modificadores.push(modificador);
  
            modificador.VARIANTES_SELECT &&
              modificador.VARIANTES_SELECT.forEach((variante) => {
                variante.CANTIDAD = modificador.CANTIDAD instanceof Object
                    ? modificador.CANTIDAD[variante.ID_VARIANTE] || 1
                    : modificador.CANTIDAD || 1;
                variante.ID_MODIFICADOR = modificador.ID_MODIFICADOR;
                variante.ID_PRODUCTO_PADRE = productos[productSelect.index].ID_PRODUCTO;
                variante.PRODUCTOS_COMPOSION_VARIANTE = typeof variante.COMPOSICION_VARIANTE === "string"
                    ? JSON.parse(variante.COMPOSICION_VARIANTE)
                    : variante.COMPOSICION_VARIANTE || null;
  
                subtotal += variante.PRECIO; // calcular el subtotal
                variante.ID_VARIANTE
                  ? variantes.push(variante)
                  : SIN.push(variante);
                // ACTUALIZAR PRECIOS POR COMBO
              });
          });
  
        combo.INGREDIENTES =
          combo.INGREDIENTES !== "Sin Ingredientes"
            ? combo.INGREDIENTES !== "Sin configuracion venta"
              ? JSON.parse(combo.INGREDIENTES)
              : []
            : [];
        combo.CANTIDAD = parseInt(combo.CANT) || 1;
        combo.VARIANTES = variantes;
        combo.MODIFICADORES = modificadores;
        // combo.PRECIO_BASE = combo.PRECIO_BASE || 0;
  
        combo.SUBTOTAL = (subtotal) || 0;
        combo.TOTAL = combo.TOTAL || 0;
        combo.SIN = SIN;
  
        delete combo.CANT;
      });
  
      // Limpieza
      productosCombo.forEach((el) => {
        delete el.AUMENTO_VALOR_COMBO;
        delete el.CANTIDAD_PERMITIDA;
        delete el.ELIMINABLE;
        delete el.INDISPENSABLE;
        delete el.LIST_INGREDIENTES;
        delete el.MAXIMO_PRODUCTOS;
        delete el.MINIMO_PRODUCTOS;
        delete el.MODIFICABLE;
      });
      productos[productSelect.index].PRODUCTOS_COMBO = productosCombo;
  
      let arr_precio_total_combo = Array.from(productos[productSelect.index].PRODUCTOS_COMBO, (el) => el.TOTAL);
      let suma_productos_combo = arr_precio_total_combo.reduce((accumulator, curr) => accumulator + curr)
      let total_combo = productos[productSelect.index].TOTAL_COMBO;
  
    productos[productSelect.index].SUBTOTAL = productos[productSelect.index].PRECIO_BASE + suma_productos_combo
      productos[productSelect.index].TOTAL = total_combo || 0;
      productos[productSelect.index].OBSERVACION = productSelect.OBSERVACION || "";
      let updateProductCombo = productos[productSelect.index];
      console.log(updateProductCombo);
      // return
      setLoader(true);
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
        queryId: 363,
        params: { ...updateProductCombo },
        fnOk: (resp) => {
          getDataCabecera();
          setLoader(false);
          salirCombo();
          MessageUtil("success", "En hora buena!!", resp.message);
        },
      });
    } catch (error) {
      console.log(error)
    }
  
  };

  const agregarComboModificadores = (el) => {
    if (el.INGREDIENTES) {
      let modificadoresCombo = el.MODIFICADORES
        ? [...JSON.parse(el.MODIFICADORES)]
        : [];
      setListModificadores([...modificadoresCombo]);
    } else {
      setListModificadores(JSON.parse(el.MODIFICADORES));
    }
  };

  const handleClickModificador = (el) => {
    setModificadorSelect(el);
    setListVariantes(
      typeof el.VARIANTES === "string"
        ? JSON.parse(el.VARIANTES)
        : el.VARIANTES || []
    );
  };

  const cambiarProducto = (el, index) => {
    setComboProductSelect({ ...el, index });
    setListProductsSelect(JSON.parse(JSON.stringify(listProductsSelect)));
    if (el && el.MODIFICABLE && el.TIPO_PRODUCTO_VENTA !== "Combo") {
      setIsGrupoSelect(true);
      if (el.TIPO_PRODUCTO_VENTA === "Decarga por Receta") {
        if (el.MODIFICADORES && typeof el.MODIFICADORES !== "string") {
          setListModificadores(el.MODIFICADORES || []);
        } else {
          let arrModifi =
            typeof el.MODIFICADORES === "string"
              ? JSON.parse(el.MODIFICADORES)
              : el.MODIFICADORES || [];
          let arrModifiWithSin = [...arrModifi];
          setListModificadores(arrModifiWithSin);
        }
      } else {
        setListModificadores(
          (typeof el.MODIFICADORES === "string"
            ? JSON.parse(el.MODIFICADORES)
            : el.MODIFICADORES) || []
        );
      }
    } else {
      setIsGrupoSelect(false);
    }
  };

  const calcularPreciosOrden = (arrProducts = listProductsSelect) => {
    let arrPrecioCombo = Array.from(arrProducts, (el) => el.TOTAL);
    let precioTotalCombo = arrPrecioCombo.length !== 0 && arrPrecioCombo.reduce((accumulator, curr) => accumulator + curr);
    let descuento = productSelect.CANTIDAD * (precioTotalCombo + productSelect.PRECIO_BASE) * (dataCabecera.DESCUENTO / 100)
    setPrecioCombo({
      TOTAL_COMBO: (productSelect.CANTIDAD * (precioTotalCombo + productSelect.PRECIO_BASE)) - descuento,
      TOTAL_ORDEN: (productSelect.CANTIDAD * (precioTotalCombo + productSelect.PRECIO_BASE)) - descuento + dataCabecera.TOTAL - productSelect.TOTAL,
    });
  };

  const calcularCantidadProductos = (arrProducts = listProductsSelect) => {
    let arrCantProducts = Array.from(
      arrProducts,
      (el) => parseInt(el.CANT) || 1
    );
    let sumaCantProducts = arrCantProducts.reduce(
      (accumulator, curr) => accumulator + curr
    );
    setCantidadProductsCombo(sumaCantProducts);
  };

  const agregarProductos = (el) => {
    el.SUB_TOTAL = el.PRECIO_BASE;
    el.TOTAL = el.PRECIO_BASE;
    let productClick = [...listProductsSelect, el];
    if (validarIngresoCombo(el, productClick)) {
      if (validarIngresoCantidad(el, undefined, productClick)) {
        let hash = {};
        let arrPruductoAñadidos = productClick.filter(
          (product) =>
            product.ID_PRODUCTO_COMBO_GRUPO === el.ID_PRODUCTO_COMBO_GRUPO
        );
        let arrProductosIguales = Array.from(
          arrPruductoAñadidos,
          (el) => el.ID_PRODUCTO
        );
        let arrProductosUnique = arrProductosIguales.filter((el) =>
          hash[el] ? false : (hash[el] = true)
        );
        if (el.MINIMO_PRODUCTOS < arrProductosUnique.length)
          return alert(
            `Solo puedes agregar ${el.MINIMO_PRODUCTOS} tipos de productos`
          );

        setComboProductSelect(el);

        // CALCULAR PRECIOS
        calcularPreciosOrden(productClick);

        // CALCULAR CANTIDAD TOTAL
        calcularCantidadProductos(productClick);
        if (el.MODIFICABLE) {
          agregarComboModificadores(el);
          setListProductsSelect(JSON.parse(JSON.stringify(productClick)));
        } else {
          setListProductsSelect(JSON.parse(JSON.stringify(productClick)));
        }
      }
    }
  };

  // LOGICA SEPARACION CUENTAS

  const calcularCantidadSeparacion = (arrProductos) => {
    let total = 0;
    if (typeof arrProductos === "string")
      arrProductos = JSON.parse(arrProductos || "[]");
    arrProductos.forEach((product) => {
      total += product.TOTAL;
    });
    return total;
  };

  const calcularCantidadPedido = (arrProductos) => {
    let cantidad = 0;
    if (typeof arrProductos === "string") arrProductos = JSON.parse(arrProductos || '[]'); 
    arrProductos.forEach(el => cantidad += el?.CANTIDAD || 0)
    return cantidad;
  }

  const handleClickProductSepararCuenta = (el, isAdd) => {
    // isAdd -> Valida si se va agregar o quitar a listado principal de productos

    if (isAdd) {
      // Click -> LADO DERECHO
      // CANALES DE VENTAS
      // let canalVentaActual = dataCabecera.ID_CANAL_VENTA;
      // let arrCanalesVentasClick = Array.from(JSON.parse(el.CANALES_VENTAS), canalVenta => canalVenta.ID_CANAL_VENTA)
      // if (!arrCanalesVentasClick.includes(canalVentaActual)) return alert("Este producto no se encuentra en ese canal de venta")

      let arrProductos = JSON.parse(pedidoVisible.PRODUCTOS);
      let productoQuitar = arrProductos.filter(
        (producto) => producto.ID_PEDIDO_PRODUCTO !== el.ID_PEDIDO_PRODUCTO
      );
      setPedidoVisible({
        ...pedidoVisible,
        PRODUCTOS: JSON.stringify(productoQuitar),
        TOTAL: calcularCantidadSeparacion(productoQuitar),
      });

      // Agregamos el producto al pedido principal
      let productosPedido = [...productos, el];
      setProductos(productosPedido);

      // Guardamos los productos al context
      let arrPedidosContext = dataLocalContext.PEDIDOS_SELECT;
      arrPedidosContext.forEach((pedido) => {
        if (parseInt(pedido.ID_PEDIDO) === pedidoVisible.ID_PEDIDO) {
          let arrProductAdd = JSON.parse(pedido.PRODUCTOS).filter(
            (producto) => producto.ID_PEDIDO_PRODUCTO !== el.ID_PEDIDO_PRODUCTO
          );

          pedido.PRODUCTOS = JSON.stringify(arrProductAdd);
          pedido.TOTAL = calcularCantidadSeparacion(productoQuitar);
          pedido.CANTIDAD = calcularCantidadPedido(productoQuitar)
        }
      });

      setDataLocalContext({
        ...dataLocalContext,
        PEDIDOS_SELECT: JSON.parse(JSON.stringify(arrPedidosContext)),
      });

      precioPedido.TOTAL = calcularCantidadSeparacion(productosPedido);
    } else {
      // Click -> LADO IZQUIERDO
      // CANALES DE VENTAS
      // let canalVentaActual = pedidoVisible.ID_CANAL_VENTA;
      // let arrCanalesVentasClick = Array.from(JSON.parse(el.CANALES_VENTAS), canalVenta => canalVenta.ID_CANAL_VENTA)
      // if (!arrCanalesVentasClick.includes(canalVentaActual)) return alert("Este producto no se encuentra en ese canal de venta")

      let productoQuitar = productos.filter(
        (producto) => producto.ID_PEDIDO_PRODUCTO !== el.ID_PEDIDO_PRODUCTO
      );
      setProductos(productoQuitar);

      // Agregamos el producto al otro pedido
      let arrProductosAgregar = JSON.parse(pedidoVisible.PRODUCTOS || "[]");
      let arrProductos = JSON.stringify([...arrProductosAgregar, el]);
      setPedidoVisible({
        ...pedidoVisible,
        CANTIDAD: calcularCantidadPedido(arrProductos),
        PRODUCTOS: arrProductos,
        TOTAL: calcularCantidadSeparacion(arrProductos),
      });

      // Guardamos los productos al context
      let arrPedidosContext = dataLocalContext.PEDIDOS_SELECT.map((pedido) => {
        if (parseInt(pedido.ID_PEDIDO) === pedidoVisible.ID_PEDIDO) {
          pedido = pedidoVisible;
          pedido.PRODUCTOS = arrProductos;
          pedido.TOTAL = calcularCantidadSeparacion(arrProductos);
          pedido.CANTIDAD = calcularCantidadPedido(productoQuitar)
        }

        return pedido;
      });

      setDataLocalContext({
        ...dataLocalContext,
        PEDIDOS_SELECT: JSON.parse(JSON.stringify(arrPedidosContext)),
      });

      precioPedido.TOTAL = calcularCantidadSeparacion(productoQuitar);
    }
  };

  const separarCuentas = (cuentasVacias) => {
    let productosPedidoActual = Array.from(productos, (producto) => {
      return { ID_PEDIDO_PRODUCTO: producto.ID_PEDIDO_PRODUCTO };
    });
    let pedido_principal = {
      ID_PEDIDO: dataCabecera.ID_PEDIDO,
      PRODUCTOS: productosPedidoActual,
    };

    let pedido_secundarios = dataLocalContext?.PEDIDOS_SELECT?.map(el => {
      let arrProductos = JSON.parse(el.PRODUCTOS || "[]");
      let productosPedidoSecundarios = Array.from(arrProductos, (producto) => {
        return { ID_PEDIDO_PRODUCTO: producto.ID_PEDIDO_PRODUCTO };
      });

      let pedido = {
        ID_PEDIDO: el.ID_PEDIDO,
        PRODUCTOS: productosPedidoSecundarios,
      };

      return pedido;
    });

    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 387,
      params: {
        PEDIDO_PRINCIPAL: pedido_principal,
        PEDIDO_SECUNDARIO: pedido_secundarios,
        CUENTAS_VACIAS: cuentasVacias,
      },
      fnOk: (resp) => {
        setDataLocalContext(null);
        openOptionsAdmin({});
        push(frontPath.SALON_ADMIN); 
        // getDataCabecera();
        // setDataLocalContext(null);
        // closeOptionsAdmin();
        // setIsSeparacionCuentas(true);
        setLoader(false);
      },
    });
  };

  const eliminarPedidosVacios = (cuentasVacias) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 417,
      params: { CUENTAS_VACIAS: cuentasVacias },
      fnOk: (resp) => {
        setLoader(false);

        if (resp.error) {
          let { type, title, message } = JSON.parse(resp.error);
          MessageUtil(type, title, message)
          return;
        }

        if (resp.message) MessageUtil("success", "En hora buena!!", resp.message)

        setIsSeparacionCuentas(true)
      },
    });
  }

  const handleCloseSepararProductos = () => {
    getProductos();
  };

  useEffect(() => {
    if (comboProductSelect && comboProductSelect.MODIFICADORES_ADD) {
      let modificadoresGuardados = JSON.parse(
        JSON.stringify(comboProductSelect.MODIFICADORES_ADD)
      );
      comboProductSelect.MODIFICADORES &&
        comboProductSelect.MODIFICADORES.forEach((modificador_db) => {
          modificadoresGuardados.forEach((modificador_save) => {
            if (
              modificador_db.ID_MODIFICADOR === modificador_save.ID_MODIFICADOR
            ) {
              let cantidadVariantes = {};
              JSON.parse(modificador_save.VARIANTES || "[]").forEach(
                (variante) =>
                  (cantidadVariantes[variante.ID_VARIANTE] = variante.CANTIDAD)
              );
              modificador_db.CANTIDAD = cantidadVariantes;
            }
          });
        });
    }
  }, [comboProductSelect]);

  useEffect(() => {
    getDataCabecera();
  }, []);

  useEffect(() => {
    if (!productSelect) return;

    if (
      productSelect &&
      productSelect.ID_TIPO_PRODUCTO_VENTA === 4 &&
      typeof productSelect.CONFIGURACION_VENTA === "string"
    ) {
      const arrConfigVenta = JSON.parse(productSelect.CONFIGURACION_VENTA);
      let arrProductos = Array.from(
        arrConfigVenta.map((element) => element),
        (el) => el.CONFIGURACION_COMBO
      );
      let arrSoloProductos = [];
      arrProductos.forEach(
        (element) =>
          element && element.forEach((el) => arrSoloProductos.push(el))
      );
      setTodosProductos(arrSoloProductos);
    }

    setCantidadProductsCombo(listProductsSelect.length);
    setPrecioCombo({
      ...precioCombo,
      TOTAL_COMBO: productSelect.TOTAL,
      TOTAL_ORDEN: precioPedido.TOTAL,
    });
  }, [productSelect]);
  return (
    <IndexLayout
      footerBar={<FooterComponent idPedido={dataCabecera.ID_PEDIDO} />}
      headerBar={headerBar}
    >
      {optionsAdmin.SEPERACION_CUENTA === false &&
      optionsAdmin.TRANSFERIR_PRODUCTOS === false ? (
        // PAGINA DE SEPARACION DESACTIVADA
        <Grid container spacing={1} sx={{ height: "85vh" }}>
          {comboSelect ? (
            <TomaPedidoCombo
              listProductsSelect={listProductsSelect}
              setListProductsSelect={setListProductsSelect}
              productSelect={productSelect}
              setProductSelect={setProductSelect}
              comboProductSelect={comboProductSelect}
              setComboProductSelect={setComboProductSelect}
              salirCombo={salirCombo}
              cambiarProducto={cambiarProducto}
              guardarCombo={guardarCombo}
              precioCombo={precioCombo}
              validarIngresoCantidad={validarIngresoCantidad}
              calcularCantidadProductos={calcularCantidadProductos}
              cantidadProductsCombo={cantidadProductsCombo}
              calcularPreciosOrden={calcularPreciosOrden}
              setPrecioCombo={setPrecioCombo}
              dataCabecera={dataCabecera}
            />
          ) : (
            <TomaPedido
              productos={productos}
              setProductos={setProductos}
              // --- PRODUCTO SELECCIONADO
              productSelect={productSelect}
              setProductSelect={setProductSelect}
              // --- PRODUCTO SELECCIONADO
              // --- COMBO SELECCIONADO
              comboSelect={comboSelect}
              setComboSelect={setComboSelect}
              // --- COMBO SELECCIONADO
              actualizarProducto={actualizarProducto}
              deleteProducto={deleteProducto}
              dataCabecera={dataCabecera}
              getDataCabecera={getDataCabecera}
              updateCanalVenta={updateCanalVenta}
              sendProductos={sendProductos}
              eliminarMultiProductos={eliminarMultiProductos}
              precioPedido={precioPedido}
              aplicarDescuento={aplicarDescuento}
              actualizarEstadoPedido={actualizarEstadoPedido}
              isSend={isSend}
              pagarPedido={pagarPedido}
              desagruparProductos={desagruparProductos}
              actualizarPedido={actualizarPedido}
              setListProductsSelect={setListProductsSelect}
              actualizarCantProducto={actualizarCantProducto}
            />
          )}

          {comboSelect ? (
            // PRODUCTO CON COMBO
            <>
              {isGrupoSelect ? (
                <ComboModifiVariComponent
                  comboProductSelect={comboProductSelect}
                  setComboProductSelect={setComboProductSelect}
                  listModificadores={listModificadores}
                  setListModificadores={setListModificadores}
                  listVariantes={listVariantes}
                  handleClickModificador={handleClickModificador}
                  modificadorSelect={modificadorSelect}
                  setModificadorSelect={setModificadorSelect}
                  setIsGrupoSelect={setIsGrupoSelect}
                  listProductsSelect={listProductsSelect}
                  setListProductsSelect={setListProductsSelect}
                  agregarProductos={agregarProductos}
                  dataCabecera={dataCabecera}
                  todosProductos={todosProductos}
                  setPrecioCombo={setPrecioCombo}
                  precioCombo={precioCombo}
                  precioPedido={precioPedido}
                  validarIngresoCantidad={validarIngresoCantidad}
                  calcularCantidadProductos={calcularCantidadProductos}
                  calcularPreciosOrden={calcularPreciosOrden}
                  productSelect={productSelect}
                />
              ) : (
                <ComboComponent
                  productSelect={productSelect}
                  comboProductSelect={comboProductSelect}
                  setComboProductSelect={setComboProductSelect}
                  setListProductsSelect={setListProductsSelect}
                  listProductsSelect={listProductsSelect}
                  setIsGrupoSelect={setIsGrupoSelect}
                  agregarComboModificadores={agregarComboModificadores}
                  dataCabecera={dataCabecera}
                  agregarProductos={agregarProductos}
                  todosProductos={todosProductos}
                />
              )}
            </>
          ) : (
            // PRODUCTO CON DESCARGA O SIN DESCARGAR
            <>
              {productSelect ? (
                <ModificadoresVariantes
                  productos={productos}
                  setProductos={setProductos}
                  productSelect={productSelect}
                  setProductSelect={setProductSelect}
                  guardarProducto={guardarProducto}
                  actualizarProducto={actualizarProducto}
                  dataCabecera={dataCabecera}
                />
              ) : (
                <CategorySubcategory
                  productos={productos}
                  setProductos={setProductos}
                  guardarProducto={guardarProducto}
                  dataCabecera={dataCabecera}
                />
              )}
            </>
          )}
        </Grid>
      ) : (
        // PAGINA DE SEPARACION ACTIVADA
        <Grid container spacing={1} sx={{ height: "85vh" }}>
          <SepararCuentaPedidos
            dataCabecera={dataCabecera}
            updateCanalVenta={updateCanalVenta}
            productos={productos}
            setProductos={setProductos}
            precioPedido={precioPedido}
            isSeparacionCuentas={isSeparacionCuentas}
            handleClickProductSepararCuenta={handleClickProductSepararCuenta}
            actualizarProducto={actualizarProducto}
            productSelect={productSelect}
            setProductSelect={setProductSelect}
            desagruparProductos={desagruparProductos}
          />
          {isSeparacionCuentas ? (
            <ListasCuentasSelect
              dataCabecera={dataCabecera}
              setIsSeparacionCuentas={setIsSeparacionCuentas}
              handleCloseSepararProductos={handleCloseSepararProductos}
              separarCuentas={separarCuentas}
              eliminarPedidosVacios={eliminarPedidosVacios}
              isConfirmarSeparacion={isConfirmarSeparacion}
              setIsConfirmarSeparacion={setIsConfirmarSeparacion}
              getDataCabecera={getDataCabecera}
            />
          ) : (
            <ListasCuentasDesplazables
              dataCabecera={dataCabecera}
              updateCanalVenta={updateCanalVenta}
              productos={productos}
              setProductos={setProductos}
              precioPedido={precioPedido}
              setIsSeparacionCuentas={setIsSeparacionCuentas}
              handleClickProductSepararCuenta={handleClickProductSepararCuenta}
              pedidoVisible={pedidoVisible}
              setPedidoVisible={setPedidoVisible}
              handleCloseSepararProductos={handleCloseSepararProductos}
              separarCuentas={separarCuentas}
              eliminarPedidosVacios={eliminarPedidosVacios}
              isConfirmarSeparacion={isConfirmarSeparacion}
              setIsConfirmarSeparacion={setIsConfirmarSeparacion}
              getDataCabecera={getDataCabecera}
            />
          )}
        </Grid>
      )}
    </IndexLayout>
  );
});

const ComboComponent = ({
  productSelect,
  comboProductSelect,
  setComboProductSelect,
  setListProductsSelect,
  listProductsSelect,
  agregarComboModificadores,
  dataCabecera,
  agregarProductos,
  todosProductos,
}) => {
  const [grupoProduct, setGrupoProduct] = useState(
    productSelect?.CONFIGURACION_VENTA
      ? JSON.parse(productSelect?.CONFIGURACION_VENTA || "[]")
      : []
  );
  const [productsGrupo, setProductsGrupo] = useState([]);
  const [openModal, setOpenModal] = useState(null);

  const grupoSelect = (group) => {
    setProductsGrupo(group);
  };

  return (
    <Grid item xs={6}>
      <Paper sx={{ display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          <Box>
            <Controls.InputSearchComponent
              label="Ingresa Texto de Búsqueda"
              name="SEARCH_CATEGORY"
              icon={ICON.SEARCH}
              onClick={() => setOpenModal(true)}
            />
          </Box>
          {/* CATEGORIA */}
          <Box>
            <Box className="box-content-grupo-combo">
              {grupoProduct.map((el, index) => (
                <Box
                  className={"styleBox styleBoxGrupo"}
                  key={index}
                  onClick={() => grupoSelect(el)}
                >
                  {el.NOMBRE_GRUPO}
                </Box>
              ))}
            </Box>
          </Box>
          <hr style={{ width: "100%" }} />
          {/* PRODUCTOS */}
          <Box>
            <Box className="box-content-productos-combo">
              {productsGrupo.CONFIGURACION_COMBO &&
                productsGrupo.CONFIGURACION_COMBO.map((el, index) => (
                  <Box
                    className="styleBox styleBoxSubGrupo"
                    key={index}
                    onClick={() =>
                      agregarProductos({
                        ...el,
                        MAXIMO_PRODUCTOS: productsGrupo.MAXIMO_PRODUCTOS,
                        MINIMO_PRODUCTOS: productsGrupo.MINIMO_PRODUCTOS,
                      })
                    }
                  >
                    {el.NOMBRE.substring(0, 25)}
                  </Box>
                ))}
            </Box>
          </Box>
        </React.Fragment>
      </Paper>
      {openModal && (
        <ModalSearchProduct
          openModal={openModal}
          setOpenModal={setOpenModal}
          agregarProductos={agregarProductos}
          dataCabecera={dataCabecera}
          todosProductos={todosProductos}
        />
      )}
    </Grid>
  );
};

const TomaPedidoCombo = ({
  listProductsSelect,
  setListProductsSelect,
  productSelect,
  setProductSelect,
  comboProductSelect,
  setComboProductSelect,
  salirCombo,
  cambiarProducto,
  guardarCombo,
  precioCombo,
  validarIngresoCantidad,
  calcularCantidadProductos,
  cantidadProductsCombo,
  calcularPreciosOrden,
  setPrecioCombo,
  dataCabecera
}) => {
  const [modalObservaciones, setModalObservaciones] = useState(false);
  const [openTeclado, setOpenTeclado] = useState(false);
  const [nameInputNumeric, setNameInputNumeric] = useState("");
  const [form, setForm] = useState({ cantidad: 0 });

  const addQuantity = (el) => {
    setOpenTeclado(true);
    setNameInputNumeric("cantidad");
    setForm({ cantidad: el.CANT })
  };

  const handleClickEnterNumeric = (numberIngresado) => {
    if (numberIngresado === 0 || numberIngresado === "0") return;

    if (
      validarIngresoCantidad(
        comboProductSelect,
        numberIngresado,
        listProductsSelect
      )
    ) {
      let newCant = numberIngresado;

      const productsAddQuantity = listProductsSelect.map((product, index) => {
        if (index === comboProductSelect.index)
          return {
            ...product,
            CANT: newCant,
            TOTAL: newCant * product.SUB_TOTAL,
          };
        else return { ...product };
      });

      let objComboSelect = { ...comboProductSelect, CANT: newCant };

      setListProductsSelect(JSON.parse(JSON.stringify(productsAddQuantity)));
      setComboProductSelect(JSON.parse(JSON.stringify(objComboSelect)));
      calcularCantidadProductos(
        JSON.parse(JSON.stringify(productsAddQuantity))
      );
      calcularPreciosOrden(JSON.parse(JSON.stringify(productsAddQuantity)));
      setForm({ cantidad: 0, desagrupar: 0 });
    } else {
      setForm({ cantidad: 0 });
    }
  }

  const deleteProductoCombo = (event, positionArr, el) => {
    event.stopPropagation()
    let arrListProductosCombo = listProductsSelect.filter((el, index) => index !== positionArr)
    setListProductsSelect([...arrListProductosCombo])
    calcularPreciosOrden(arrListProductosCombo)
    calcularCantidadProductos(arrListProductosCombo)
  }

  return (
    <Grid item xs={6}>
      <Paper sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <React.Fragment>
          <Stack direction="column" sx={{ height: "100%" }}>
            <Box
              sx={{ display: "block css-bg-celeste" }}
              className="css-bg-celeste"
            >
              <Typography
                variant="subtitle1"
                component="div"
                sx={{ padding: "0 15px", textAlign: "center" }}
              >
                {productSelect?.NOMBRE}
              </Typography>
            </Box>

            <Controls.ButtonComponent
              icon={productSelect?.OBSERVACION ? ICON.ASSIGNMENT : ICON.ADD}
              title={
                productSelect?.OBSERVACION ? "OBSERVACIÓN" : "AÑADIR OBSERVACIÓN"
              }
              className={
                productSelect?.OBSERVACION ? "button-secondary" : "button-blue"
              }
              onClick={() => setModalObservaciones(true)}
            />

            <TableContainer
              sx={{ height: "100%", maxHeight: 450 }}
              className="scrollbar-box"
            >
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ padding: "5px 16px", width: "20px" }}>
                      Cant.
                    </TableCell>
                    <TableCell sx={{ padding: "5px 16px", width: "160px" }}>
                      Productos
                    </TableCell>
                    <TableCell sx={{ padding: "5px 16px" }}>Subtotal</TableCell>
                    <TableCell sx={{ padding: "5px 16px" }}>Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {listProductsSelect && listProductsSelect.length > 0 ? (
                    listProductsSelect.map((el, index) => (
                      <React.Fragment key={index}>
                        <TableRow onClick={() => cambiarProducto(el, index)}>
                          <TableCell sx={{ padding: "5px 16px" }}>
                            <span
                              style={{
                                background: "#EBECFF",
                                padding: "8px 10px",
                                borderRadius: "5px",
                              }}
                              onClick={() => addQuantity(el)}
                            >
                              {el.CANT || "1"}
                            </span>
                          </TableCell>
                          <TableCell
                            sx={{ padding: "5px 16px", width: "120px" }}
                          >
                            { el.INDISPENSABLE && <Typography variant="subtitle2" component="div" sx={{ color: "#00930F" }}>Producto Indispensable</Typography> }
                            {el.NOMBRE}
                            {el.MODIFICADORES &&
                              typeof el.MODIFICADORES !== "string" &&
                              el.MODIFICADORES.map((modificador, index) => (
                                <React.Fragment key={index}>
                                  <span key={index}>
                                    {modificador.VARIANTES_SELECT &&
                                      modificador.VARIANTES_SELECT.map(
                                        (variante, index) => (
                                          <React.Fragment key={index}>
                                            <br />
                                            <span>{modificador.NOMBRE_MODIFI} {variante.NOMBRE} {variante.TIPO === "VARIANTE" && variante.CANTIDAD} <span style={{ color: "#00930f" }}>{(variante.PRECIO !== undefined && variante.PRECIO !== null && variante.PRECIO !== 0) && `+S/${ComponentsUtil.formatMoney(variante.PRECIO)}`}</span></span>
                                          </React.Fragment>
                                        )
                                      )}
                                  </span>
                                </React.Fragment>
                              ))}
                            <Typography
                              variant="subtitle2"
                              component="div"
                              sx={{
                                display: "flex",
                                gap: "3px",
                                alignItems: "center",
                              }}
                              className="css-font-blue-light"
                            >
                              {el.OBSERVACION && ICON.INFO}
                              {el.OBSERVACION}
                            </Typography>
                          </TableCell>
                          <TableCell sx={{ padding: "5px 16px" }}>
                            S/{ComponentsUtil.formatMoney(el.SUB_TOTAL) || 0}
                          </TableCell>
                          <TableCell sx={{ padding: "5px 16px" }}>
                            <Stack
                              direction="row"
                              spacing={2}
                              alignItems="center"
                            >
                              <span>
                                S/
                                {ComponentsUtil.formatMoney(el.TOTAL) ||
                                  ComponentsUtil.formatMoney(el.PRECIO_BASE) ||
                                  0}
                              </span>
                              {(!el.INDISPENSABLE && el.ELIMINABLE) && (
                                <Controls.ButtonIconComponent
                                  icon={ICON.DELETE}
                                  title="Eliminar"
                                  onClick={(e) => deleteProductoCombo(e, index, el)}
                                />
                              )}
                            </Stack>
                          </TableCell>
                        </TableRow>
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

            <Stack direction="column">
              <Typography
                variant="h6"
                component="div"
                style={{ textAlign: "right", margin: "0px", paddingRight: 3 }}
              >
                Unidades Ingresadas ({cantidadProductsCombo}) de (
                {productSelect?.MAXIMO_UNIDADES_COMBO})
              </Typography>
              <Typography
                variant="h6"
                component="div"
                style={{ textAlign: "right", margin: "0px", paddingRight: 3 }}
                className="css-bg-stock css-font-blue"
              >
                TOTAL COMBO: S/
                {ComponentsUtil.formatMoney(precioCombo.TOTAL_COMBO)}
              </Typography>
              <Typography
                variant="h6"
                component="div"
                style={{ textAlign: "right", margin: "0px", paddingRight: 3 }}
              >
                TOTAL ORDEN: S/
                {ComponentsUtil.formatMoney(precioCombo.TOTAL_ORDEN)}
              </Typography>
            </Stack>
          </Stack>

          <Stack
            spacing={2}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="VOLVER"
              icon={ICON.BACK}
              className={"button-secondary"}
              onClick={salirCombo}
            />
            <Controls.ButtonComponent
              title="LISTO"
              icon={ICON.CHECK}
              className={"button-principal"}
              onClick={guardarCombo}
            />
          </Stack>
        </React.Fragment>
      </Paper>

      {openTeclado && (
        <TecladoNumerico
          openModalTecladoNumerico={openTeclado}
          setOpenModalTecladoNumerico={setOpenTeclado}
          formNumeric={form}
          setFormNumeric={setForm}
          nameInputNumeric={nameInputNumeric}
          setNameInputNumeric={setNameInputNumeric}
          handleClickEnter={handleClickEnterNumeric}
        />
      )}

      {modalObservaciones && (
        <ModalObservacion
          openModal={modalObservaciones}
          setOpenModal={setModalObservaciones}
          productSelect={productSelect}
          setProductSelect={setProductSelect}
        />
      )}
    </Grid>
  );
};

const ModalObservacion = ({
  openModal,
  setOpenModal,
  productSelect,
  setProductSelect,
}) => {
  const { data, handleInputFormChange, resetForm } = useFormValidation({
    OBSERVACION: productSelect.OBSERVACION || "",
  }); // STATE DE INPUTS AL ESCRIBIR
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
  };

  const guardarObservacion = () => {
    setProductSelect({ ...productSelect, ...dataForm });
    resetForm();
    setOpenModal(false);
  };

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
              onClick={() => {
                setOpenModal(false);
                resetForm();
              }}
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

const ComboModifiVariComponent = ({
  comboProductSelect,
  setComboProductSelect,
  listModificadores,
  setListModificadores,
  listVariantes,
  handleClickModificador,
  modificadorSelect,
  setModificadorSelect,
  setIsGrupoSelect,
  listProductsSelect,
  setListProductsSelect,
  agregarProductos,
  dataCabecera,
  todosProductos,
  setPrecioCombo,
  precioCombo,
  precioPedido,
  validarIngresoCantidad,
  calcularCantidadProductos,
  calcularPreciosOrden,
  productSelect
}) => {
  const [form] = useState({ SEARCH_CATEGORY: "" });
  const [listVariantesSelect, setListVariantesSelect] = useState(
    modificadorSelect ? modificadorSelect.ALL_VARIANTES || [] : []
  );
  const [varianteSelect, setVarianteSelect] = useState(null);
  const [cantidad, setCantidad] = useState(
    modificadorSelect ? modificadorSelect.CANTIDAD || [] : []
  );
  const [cantidadIngresada, setCantidadIngresada] = useState(0);
  const [cantProduct, setCantProduct] = useState(comboProductSelect.CANT || 1);

  const [openModal, setOpenModal] = useState(null);
  const [config, setConfig] = useState({
    sqlQuery: null,
    params: {},
  });
  const handleClickModal = (values) => {
    setConfig(values);
  };

  const returnIdBoton = (el = varianteSelect) =>
    el.ID_VARIANTE || el.ID_PRODUCTO;
  const sumValues = (obj) => Object.values(obj).reduce((a, b) => a + b) || 0;

  const agregarVariante = () => {
    if (modificadorSelect.NUMERO_VARIANTES <= listVariantesSelect.length)
      return;
    setListVariantesSelect([...listVariantesSelect, varianteSelect]);
  };

  const quitarVariante = () => {
    if (listVariantesSelect.length <= 0) return;
    const arrVariantesRestantes = listVariantesSelect.filter(
      (el) => returnIdBoton() !== returnIdBoton(el)
    );
    const arrVariantesQuitar = listVariantesSelect.filter(
      (el) => returnIdBoton() === returnIdBoton(el)
    );
    arrVariantesQuitar.splice(0, 1);

    setListVariantesSelect([...arrVariantesRestantes, ...arrVariantesQuitar]);
  };

  const sumarDuplicados = () => {
    listVariantes = Array.from(listVariantesSelect, (el) => returnIdBoton(el));
    let cant = listVariantes.reduce(
      (prev, cur) => ((prev[cur] = prev[cur] + 1 || 1), prev),
      {}
    );
    setCantidad(cant);
  };

  const requiereIngresoCant = () => {
    if (varianteSelect && !varianteSelect.INGRESO_CANT) {
      if (
        listVariantesSelect.findIndex(
          (el) => returnIdBoton(el) === returnIdBoton()
        ) === -1
      ) {
        agregarVariante();
      } else {
        let arrVariantes = listVariantesSelect.filter(
          (el) => returnIdBoton(el) !== returnIdBoton()
        );
        setListVariantesSelect(JSON.parse(JSON.stringify(arrVariantes)));
      }
    }
  };

  // ACCIONES

  const cantOperation = (value, isOperation) => {
    if (cantProduct <= 1 && !isOperation) return;
    let cant = null;

    if (value) {
      cant = parseInt(cantProduct) + value;
      setCantProduct(cant);
    }

    setCantProduct(cant);
  };

  const guardarVariantes = () => {
    let hash = {};
    let arrVariantesUnique = listVariantesSelect.filter((el) =>
      hash[returnIdBoton(el)] ? false : (hash[returnIdBoton(el)] = true)
    );
    let indice = listModificadores.findIndex(
      (el) => el.ID_MODIFICADOR === modificadorSelect.ID_MODIFICADOR
    );

    let objModificador = JSON.parse(JSON.stringify(listModificadores[indice]));
    objModificador.VARIANTES_SELECT = JSON.parse(
      JSON.stringify(arrVariantesUnique)
    );
    objModificador.ALL_VARIANTES = JSON.parse(
      JSON.stringify(listVariantesSelect)
    );
    objModificador.CANTIDAD = cantidad;
    objModificador.CANT_INGRESADA =
      Object.entries(cantidad).length !== 0 ? sumValues(cantidad) : 0;

    listModificadores[indice] = JSON.parse(JSON.stringify(objModificador));
    setVarianteSelect(null);
    setModificadorSelect(null);
  };

  const guardarModificadores = () => {
    let indice = comboProductSelect.index;
    let subtotal = 0;
    let total = 0;
    let precioBase = listProductsSelect[indice].PRECIO_BASE || 0;

    if (!listModificadores) return;
    if (!validarIngresoCantidad(listProductsSelect[indice], cantProduct))
      return;

    listModificadores &&
      listModificadores.forEach((modificador) => {
        modificador.VARIANTES_SELECT &&
          modificador.VARIANTES_SELECT.forEach((variante) => {
            subtotal +=
              variante.PRECIO ||
              0 * modificador.CANTIDAD[variante.ID_VARIANTE] ||
              0;
          });
      });

    listProductsSelect[indice].MODIFICADORES = JSON.parse(
      JSON.stringify(listModificadores || [])
    );
    listProductsSelect[indice].OBSERVACION = comboProductSelect.OBSERVACION;
    listProductsSelect[indice].CANT = cantProduct;
    listProductsSelect[indice].SUB_TOTAL = precioBase + subtotal;
    listProductsSelect[indice].TOTAL = parseInt(cantProduct) * listProductsSelect[indice].SUB_TOTAL;
    listProductsSelect.forEach((el) => (total += el.TOTAL)); // CALCULAR PRECIO TOTAL DEL COMBO
    calcularCantidadProductos(); // CALCULAR CANTIDAD TOTAL DE PRODUCTOS INGRESADOS
    calcularPreciosOrden();

    // console.log(productSelect)

    // let precioQuitado = 0
    // if (precioCombo.TOTAL_COMBO > productSelect.PRECIO_BASE + total) { // DISMINUYE EL PRECIO
    //   precioQuitado = precioCombo.TOTAL_COMBO - (productSelect.PRECIO_BASE + total)
    // }

    // setPrecioCombo({
    //   TOTAL_COMBO: productSelect.PRECIO_BASE + total,
    //   TOTAL_ORDEN: precioCombo.TOTAL_ORDEN + listProductsSelect[indice].TOTAL - precioQuitado,
    // })

    setListProductsSelect(JSON.parse(JSON.stringify([...listProductsSelect])));
    setIsGrupoSelect(false);
  };

  const descartarModificador = () => {
    setIsGrupoSelect(false);
  };

  const volverVariante = () => {
    setModificadorSelect(null);
    setListVariantesSelect([]);
    setVarianteSelect(null);
    setCantidad([]);
    setCantidadIngresada(0);
  };

  useEffect(() => {
    if (modificadorSelect) {
      if (modificadorSelect.ALL_VARIANTES) return;
      let arrVariantes = [];

      modificadorSelect.VARIANTES_SELECT &&
        modificadorSelect.VARIANTES_SELECT.forEach((el) => {
          let i = 0;
          while (i < el.CANTIDAD) {
            arrVariantes.push(el);
            i++;
          }
        });
      setListVariantesSelect(JSON.parse(JSON.stringify([...arrVariantes])));
    }
  }, [modificadorSelect]);

  useEffect(() => {
    if (modificadorSelect) {
      setCantidadIngresada(listVariantesSelect.length);
      sumarDuplicados();
    }
  }, [listVariantesSelect]);

  useEffect(() => {
    if (modificadorSelect) {
      sumarDuplicados();
      requiereIngresoCant();
    }
  }, [varianteSelect]);

  useEffect(() => {
    if (modificadorSelect) {
      setCantidad(modificadorSelect.CANTIDAD);
      modificadorSelect.ALL_VARIANTES &&
        setListVariantesSelect(modificadorSelect.ALL_VARIANTES || []);
      sumarDuplicados();
    }
  }, [modificadorSelect]);

  useEffect(() => {
    setCantProduct(comboProductSelect.CANT || 1);
  }, [comboProductSelect]);

  return (
    <Grid item xs={6}>
      <Paper sx={{ display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          <Box>
            <Controls.InputSearchComponent
              label="Ingresa Texto de Búsqueda"
              name="SEARCH"
              value={form.SEARCH}
              icon={ICON.SEARCH}
              onClick={() => {
                setOpenModal(true);
                handleClickModal({
                  sqlQuery: 345,
                  params: { ID_SUB_CATEGORIA: 0 },
                  select: null,
                  type: "producto",
                });
              }}
            />
          </Box>
        </React.Fragment>

        {modificadorSelect ? (
          <VariantesComponent
            modificadorSelect={modificadorSelect}
            listVariantes={listVariantes}
            volverVariante={volverVariante}
            agregarVariante={agregarVariante}
            quitarVariante={quitarVariante}
            listVariantesSelect={listVariantesSelect}
            setListVariantesSelect={setListVariantesSelect}
            cantidadIngresada={cantidadIngresada}
            cantidad={cantidad}
            varianteSelect={varianteSelect}
            setVarianteSelect={setVarianteSelect}
            returnIdBoton={returnIdBoton}
            guardarVariantes={guardarVariantes}
          />
        ) : (
          <ModificadoresComponent
            comboProductSelect={comboProductSelect}
            setComboProductSelect={setComboProductSelect}
            listModificadores={listModificadores}
            handleClickModificador={handleClickModificador}
            descartarModificador={descartarModificador}
            guardarModificadores={guardarModificadores}
            cantOperation={cantOperation}
            cantProduct={cantProduct}
          />
        )}
      </Paper>
      {openModal && (
        <ModalSearchProduct
          openModal={openModal}
          setOpenModal={setOpenModal}
          agregarProductos={agregarProductos}
          dataCabecera={dataCabecera}
          todosProductos={todosProductos}
        />
      )}
    </Grid>
  );
};

const ModificadoresComponent = ({
  comboProductSelect,
  setComboProductSelect,
  listModificadores,
  handleClickModificador,
  descartarModificador,
  guardarModificadores,
  cantOperation,
  cantProduct,
}) => {
  const styleButton = {
    width: "40px",
    height: "40px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    "&:active": {
      transform: "scale(1.2)",
    },
  };
  const [modalObservaciones, setModalObservaciones] = useState(false);
  return (
    <Box
      sx={{
        height: "79vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Stack direction="row" sx={{ flexWrap: "wrap" }}>
        {listModificadores &&
          (typeof listModificadores === "string"
            ? JSON.parse(listModificadores)
            : listModificadores
          ).map((el, index) => (
            <Box
              key={index}
              onClick={() => handleClickModificador(el)}
              className={
                el.VARIANTES_SELECT && el.VARIANTES_SELECT.length > 0
                  ? "styleBox card-azul"
                  : "styleBox styleBoxGrupo"
              }
            >
              {el.NOMBRE_MODIFI}
            </Box>
          ))}
      </Stack>

      <Box>
        <Grid container>
          <Grid item xs={12}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Stack
                direction="row"
                alignItems="center"
                sx={{
                  height: "40px",
                  boxShadow: "0 4px 4px 0 #00000035",
                }}
              >
                <Box
                  className="css-bg-celeste"
                  sx={styleButton}
                  onClick={() => cantOperation(-1, false)}
                >
                  {ICON.MINUS}
                </Box>
                <Box sx={styleButton}>{cantProduct}</Box>
                <Box
                  className="css-bg-celeste"
                  sx={styleButton}
                  onClick={() => cantOperation(1, true)}
                >
                  {ICON.ADD}
                </Box>
              </Stack>

              <Box>
                <Typography
                  variant="body2"
                  component="div"
                  className="css-bg-celeste"
                  sx={{
                    width: "100%",
                    borderRadius: "10px",
                    padding: "10px",
                  }}
                >
                  {comboProductSelect.NOMBRE}{" "}
                  {listModificadores &&
                    listModificadores.map((modificador, index) => (
                      <span key={index}>
                        <br />
                        {modificador.VARIANTES_SELECT &&
                          modificador.VARIANTES_SELECT.map((el, index) => (
                            <span key={index}>
                              {modificador.NOMBRE_MODIFI} {el.NOMBRE},{" "}
                            </span>
                          ))}
                      </span>
                    ))}
                </Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid item xs={12}>
            <Stack direction="row" alignItems="center" spacing={1}>
              {ICON.INFO}
              <Typography
                variant="body1"
                component="span"
                className="css-font-blue"
              >
                Observaciones de Pedido
              </Typography>
            </Stack>
          </Grid>

          <Grid item xs={12}>
            <Typography
              variant="body1"
              component="p"
              className="css-bg-celeste"
              onClick={() => setModalObservaciones(true)}
              sx={{
                padding: "10px",
                textAlign: "center",
              }}
            >
              {comboProductSelect.OBSERVACION || "Sin Observaciones"}
            </Typography>
          </Grid>
        </Grid>
        <br />
        <Stack direction="row" spacing={2} justifyContent="center">
          <Button
            variant="outlined"
            className="button-danger"
            onClick={descartarModificador}
          >
            <Stack direction="column" spacing={0}>
              <span>{ICON.CLOSE}</span>
              <span>Descartar</span>
            </Stack>
          </Button>

          <Button
            variant="outlined"
            className="button-principal"
            onClick={guardarModificadores}
          >
            <Stack direction="column" spacing={0}>
              <span>{ICON.CHECK}</span>
              <span>Guardar</span>
            </Stack>
          </Button>
        </Stack>
      </Box>

      {modalObservaciones && (
        <ModalObservacion
          openModal={modalObservaciones}
          setOpenModal={setModalObservaciones}
          productSelect={comboProductSelect}
          setProductSelect={setComboProductSelect}
        />
      )}
    </Box>
  );
};

/**
 *
 * @param {TIPO}
 * VARIANTES || PRODUCTO
 * este componente toma tanto de variantes o
 * de productos depende del boton de la botonera
 * que se escoja
 * @returns
 */

const VariantesComponent = ({
  modificadorSelect,
  listVariantes,
  listVariantesSelect,
  setListVariantesSelect,
  volverVariante,
  agregarVariante,
  quitarVariante,
  cantidadIngresada,
  cantidad,
  varianteSelect,
  setVarianteSelect,
  returnIdBoton,
  guardarVariantes,
}) => {
  const styleButton = {
    width: "40px",
    height: "40px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    "&:active": {
      transform: "scale(1.2)",
    },
  };

  return (
    <Box
      sx={{
        height: "79vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Box>
        <Typography
          variant="body1"
          component="p"
          className="css-bg-celeste"
          sx={{
            padding: "10px",
            textAlign: "center",
          }}
        >
          {modificadorSelect.NOMBRE_MODIFI}
        </Typography>

        <Typography variant="body1" component="p">
          Selecciona Variantes
        </Typography>

        <Stack direction="row" sx={{ flexWrap: "wrap" }}>
          {listVariantes.map((el, index) => (
            <Box
              key={index}
              onClick={() => setVarianteSelect({ ...el })}
              className={
                cantidad && cantidad[returnIdBoton(el)]
                  ? "styleBox card-azul"
                  : "styleBox styleBoxGrupo"
              }
            >
              {el.NOMBRE}
            </Box>
          ))}
        </Stack>
      </Box>

      <Box>
        <Grid container>
          <Grid item xs={12}>
            {varianteSelect && varianteSelect.INGRESO_CANT !== 0 && (
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                justifyContent="space-between"
              >
                <Typography
                  variant="body2"
                  component="p"
                  className="css-bg-celeste"
                  sx={{
                    borderRadius: "10px",
                    padding: "10px",
                  }}
                >
                  ¿Cuántos Incluímos en la receta?
                </Typography>

                <Stack
                  direction="row"
                  alignItems="center"
                  sx={{
                    height: "40px",
                    boxShadow: "0 4px 4px 0 #00000035",
                  }}
                >
                  <Box
                    className="css-bg-celeste"
                    sx={styleButton}
                    onClick={() => quitarVariante()}
                  >
                    {ICON.MINUS}
                  </Box>
                  <Box sx={styleButton}>
                    {(varianteSelect && cantidad[varianteSelect.ID_VARIANTE]) ||
                      0}
                  </Box>
                  <Box
                    className="css-bg-celeste"
                    sx={styleButton}
                    onClick={() => agregarVariante()}
                  >
                    {ICON.ADD}
                  </Box>
                </Stack>
              </Stack>
            )}
          </Grid>

          <Grid item xs={12}>
            <Typography
              variant="subtitle2"
              component="b"
              className="css-font-blue"
            >
              Ingresados ({cantidadIngresada}) de{" "}
              {modificadorSelect.NUMERO_VARIANTES}
            </Typography>
          </Grid>
        </Grid>
        <br />

        <Stack
          spacing={2}
          direction="row"
          justifyContent="center"
          alignItems="center"
        >
          <Controls.ButtonComponent
            title="VOLVER"
            icon={ICON.BACK}
            className={"button-secondary"}
            onClick={volverVariante}
          />
          <Controls.ButtonComponent
            title="LISTO"
            icon={ICON.CHECK}
            className={"button-principal"}
            onClick={guardarVariantes}
          />
        </Stack>
      </Box>
    </Box>
  );
};

const ModalSearchProduct = ({
  openModal,
  setOpenModal,
  agregarProductos,
  dataCabecera,
  todosProductos,
}) => {
  const [form, setForm] = useState({ SEARCH: "" }); // STATE DE INPUTS AL ESCRIBIR
  const { setLoader } = useContext(Context);
  const [listData, setListData] = useState(todosProductos);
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
    handleClickCard,
  } = useFormTeclado(form, true, {
    name: "[data-products]",
    table: useRef(null),
  });

  const handleClickSelect = () => {
    agregarProductos(dataElementSelect);
    setOpenModal(false);
  };

  const searchList = () => {
    let newRegex = new RegExp(`${dataForm.SEARCH}`, "gi");
    let arrBusquedaProducts = todosProductos.map(
      (el) => el.NOMBRE.match(newRegex) && el
    );
    let arrSoloProductos = [];
    arrBusquedaProducts.forEach((el) => el && arrSoloProductos.push(el));
    setListData(arrSoloProductos);
  };

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      full
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <Typography
            variant="subtitle1"
            sx={{ textAlign: "center" }}
            component="div"
          >
            INGRESA PRODUCTO A BUSCAR
          </Typography>
          {/* <h2 style={{ textAlign: "center" }}>INGRESA PRODUCTO A BUSCAR</h2> */}
          <Controls.InputSearchComponent
            label="Ingresa el texto aquí"
            name="SEARCH"
            value={dataForm.SEARCH}
            icon={ICON.SEARCH}
            onClick={() => handleInputTeclado("SEARCH")}
            onClickIcon={searchList}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer
            ref={tableRef}
            sx={{ maxHeight: 280 }}
            className="scrollbar-box"
          >
            <Table>
              <TableBody>
                {listData &&
                  listData.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell
                        sx={{ padding: "2px", position: "relative" }}
                        onClick={() => handleClickCard(el)}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          data-products={JSON.stringify(el)}
                          className={
                            dataElementSelect && dataElementSelect === el
                              ? "card-azul"
                              : ""
                          }
                          sx={{
                            padding: "10px 15px",
                            border: "solid 1px #ccc",
                            borderRadius: "5px",
                            position: "relative",
                            zIndex: "100",
                          }}
                        >
                          <span>{el.NOMBRE}</span>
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
              onClick={() => setOpenModal(false)}
            />
            <Controls.ButtonComponent
              title="CONFIRMAR"
              className={"button-principal"}
              onClick={handleClickSelect}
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

// SEPARACION DE CUENTAS
const SepararCuentaPedidos = ({
  dataCabecera,
  updateCanalVenta,
  productos,
  precioPedido,
  isSeparacionCuentas,
  handleClickProductSepararCuenta,
  actualizarProducto,
  productSelect,
  setProductSelect,
  desagruparProductos
}) => {
  const [openTeclado, setOpenTeclado] = useState(false);
  const [nameInputNumeric, setNameInputNumeric] = useState("");
  const [form, setForm] = useState({ cantidad: 0, desagrupar: 0 });
  const [confirmUngroup, setConfirmUngroup] = useState(false);
  const [cantidadItems, setCantidadItems] = useState(0);
  const [modalEditClient, setModalEditClient] = useState(false);
  const [modalObservaciones, setModalObservaciones] = useState(false);
  const { data, setData } = useFormValidation({
    OBSERVACION: "",
  });
  const [multiSelectProduct] = useState([]);

  const editClient = () => {
    // setModalEditClient(true);
  };

  const calcularCantItems = () => {
    let cant = 0;
    productos.forEach((el) => {
      cant += el.CANTIDAD;
    });
    setCantidadItems(cant);
  };

  //  CARD DE PRODUCTOS - DESCARGA DIRECTA || COMBO
  const ProductoDescargaDirecta = ({ el, index }) => {
    return (
      <>
        <TableRow
          sx={{ cursor: "pointer" }}
          className={
            el.FLG_ENVIADO && multiSelectProduct.includes(el.ID_PEDIDO_PRODUCTO)
              ? "css-bg-celeste"
              : ""
          }
          onClick={() =>
            !isSeparacionCuentas && handleClickProductSepararCuenta(el, false)
          }
        >
          <TableCell sx={{ padding: "5px 16px" }}>
            <span
              style={{
                background: "#EBECFF",
                padding: "8px 10px",
                borderRadius: "5px",
              }}
            >
              {el.CANTIDAD || "01"}
            </span>
          </TableCell>
          <TableCell sx={{ padding: "5px 16px", width: "120px" }}>
            {el.NOMBRE}
            {el.MODIFICADORES &&
              (typeof el.MODIFICADORES === "string"
                ? JSON.parse(el.MODIFICADORES)
                : el.MODIFICADORES
              ).map((modificador, index) => (
                <React.Fragment key={index}>
                  <span key={index}>
                    {(typeof modificador.VARIANTES === "string"
                      ? JSON.parse(modificador?.VARIANTES || "[]")
                      : modificador?.VARIANTES || []
                    ).map((variante, index) => (
                      <React.Fragment key={index}>
                        <br />
                        <span>
                          {modificador.NOMBRE_MODIFI} {variante.NOMBRE}{" "}
                          {variante.TIPO === "VARIANTE" && variante.CANTIDAD}{" "}
                          <span style={{ color: "#00930f" }}>
                            {variante.PRECIO !== undefined &&
                              variante.PRECIO !== null &&
                                variante.PRECIO !== 0 &&
                              `+S/${variante.PRECIO}`}
                          </span>
                        </span>
                      </React.Fragment>
                    ))}
                  </span>
                </React.Fragment>
              ))}
            <Typography
              variant="subtitle2"
              component="div"
              sx={{ display: "flex", gap: "3px", alignItems: "center" }}
              className="css-font-blue-light"
            >
              {el.OBSERVACION && ICON.INFO}
              {el.OBSERVACION}
            </Typography>
          </TableCell>
          <TableCell sx={{ padding: "5px 16px" }}>
            S/{ComponentsUtil.formatMoney(el.SUB_TOTAL)}
          </TableCell>
          <TableCell sx={{ padding: "5px 16px" }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              {parseFloat(el.TOTAL) !== el.SUB_TOTAL * (el.CANTIDAD || 1) ? (
                <Box>
                  <Typography
                    variant="subtitle2"
                    component="div"
                    sx={{ textDecoration: "line-through" }}
                  >
                    S/
                    {ComponentsUtil.formatMoney(
                      el.SUB_TOTAL * (el.CANTIDAD || 1)
                    )}
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    component="div"
                    sx={{ color: "red" }}
                  >
                    S/{ComponentsUtil.formatMoney(el.TOTAL)}
                  </Typography>
                </Box>
              ) : (
                <Typography variant="subtitle2" component="div">
                  S/{ComponentsUtil.formatMoney(el.TOTAL)}
                </Typography>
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
    );
  };

  const ProductoCombo = ({ el, index }) => {
    return (
      <>
        <TableRow
          sx={{ cursor: "pointer" }}
          onClick={() =>
            !isSeparacionCuentas && handleClickProductSepararCuenta(el, false)
          }
        >
          <TableCell sx={{ padding: "5px 16px" }}>
            <span
              style={{
                background: "#EBECFF",
                padding: "8px 10px",
                borderRadius: "5px",
              }}
            >
              {el.CANTIDAD || "01"}
            </span>
          </TableCell>
          <TableCell sx={{ padding: "5px 16px", width: "120px" }}>
            <Typography
              variant="subtitle2"
              component="div"
              sx={{ color: "#00930F" }}
            >
              Producto Combo
            </Typography>
            {el.NOMBRE}
            <Typography
              variant="subtitle2"
              component="div"
              sx={{ display: "flex", gap: "3px", alignItems: "center" }}
              className="css-font-blue-light"
            >
              {el.OBSERVACION && ICON.INFO}
              {el.OBSERVACION}
            </Typography>
          </TableCell>
          <TableCell sx={{ padding: "5px 16px" }}>
            S/{ComponentsUtil.formatMoney(el.SUB_TOTAL)}
          </TableCell>
          <TableCell sx={{ padding: "5px 16px" }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              {parseFloat(el.TOTAL) !== el.SUB_TOTAL * (el.CANTIDAD || 1) ? (
                <Box>
                  <Typography
                    variant="subtitle2"
                    component="div"
                    sx={{ textDecoration: "line-through" }}
                  >
                    S/
                    {ComponentsUtil.formatMoney(
                      el.SUB_TOTAL * (el.CANTIDAD || 1)
                    )}
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    component="div"
                    sx={{ color: "red" }}
                  >
                    S/{ComponentsUtil.formatMoney(el.TOTAL)}
                  </Typography>
                </Box>
              ) : (
                <Typography variant="subtitle2" component="div">
                  S/{ComponentsUtil.formatMoney(el.TOTAL)}
                </Typography>
              )}
            </Stack>
          </TableCell>
        </TableRow>
      </>
    );
  };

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

  useEffect(() => {
    dataCabecera.OBSERVACION &&
      setData({ OBSERVACION: dataCabecera.OBSERVACION || "" });
  }, [dataCabecera]);

  useEffect(() => {
    calcularCantItems();
  }, [productos]);

  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper sx={{ display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          {isSeparacionCuentas ? (
            <Box
              sx={{
                display: multiSelectProduct.length === 0 ? "flex" : "none",
                flexDirection: "column",
              }}
            >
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
                  <small style={{ textAlign: "center" }}>
                    {dataCabecera.FECHA_REGISTRO}
                  </small>
                </Box>
              </Stack>

              <Stack
                direction="row"
                justifyContent="space-between"
                className={"header-table"}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textTransform: "uppercase",
                  }}
                >
                  {ICON.ASSIGNMENT} {dataCabecera.NOMBRE_CANAL_VENTA}
                </Box>
                
                {dataCabecera.NOMBRE_CANAL_VENTA === "Salon" && (
                  <>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "100%",
                      }}
                    >
                      {ICON.TIMER_OUTLINE} {dataCabecera.TIEMPO || ""}
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "100%",
                      }}
                    >
                      {ICON.GROUP} {dataCabecera.COMENSALES || "0"}
                    </Box>
                  </>
                )}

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
                  />
                </Box>
              </Stack>

              <Controls.ButtonComponent
                icon={data.OBSERVACION ? ICON.ASSIGNMENT : ICON.ADD}
                title={data.OBSERVACION ? "OBSERVACIÓN" : "AÑADIR OBSERVACIÓN"}
                className={
                  data.OBSERVACION ? "button-secondary" : "button-blue"
                }
                onClick={() => setModalObservaciones(true)}
              />
            </Box>
          ) : (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
              }}
            >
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
                  {dataCabecera.ID_PEDIDO}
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
                  <Typography variant="h6" component="span">
                    {dataCabecera.CORRELATIVO}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    border: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "20%",
                  }}
                >
                  {dataCabecera.ID_PEDIDO}
                </Box>
              </Stack>
            </Box>
          )}

          <Box
            sx={{
              display:
                multiSelectProduct.length > 0 ? "block css-bg-celeste" : "none",
            }}
            className="css-bg-celeste"
          >
            <Typography
              variant="subtitle1"
              component="span"
              sx={{ padding: "0 15px" }}
            >
              SELECCIONA PRODUCTO
            </Typography>
          </Box>

          <TableContainer sx={{ height: 430 }} className="scrollbar-box">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ padding: "5px 16px", width: "20px" }}>
                    Cant.
                  </TableCell>
                  <TableCell sx={{ padding: "5px 16px", width: "160px" }}>
                    Productos
                  </TableCell>
                  <TableCell sx={{ padding: "5px 16px" }}>Subtotal</TableCell>
                  <TableCell sx={{ padding: "5px 16px" }}>Total</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {productos && productos.length > 0 ? (
                  productos.map((el, index) => (
                    <React.Fragment key={index}>
                      {el.ID_TIPO_PRODUCTO_VENTA === 4 ? (
                        <ProductoCombo el={el} index={index} />
                      ) : (
                        <ProductoDescargaDirecta el={el} index={index} />
                      )}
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
            <h2 style={{ margin: "0px" }}>ITEMS: {cantidadItems || 0}</h2>
            <h2 style={{ margin: "0px" }}>
              TOTAL: S/{ComponentsUtil.formatMoney(precioPedido.TOTAL) || 0}
            </h2>
          </Stack>
        </React.Fragment>
      </Paper>
      {openTeclado && (
        <TecladoNumerico
          openModalTecladoNumerico={openTeclado}
          setOpenModalTecladoNumerico={setOpenTeclado}
          formNumeric={form}
          setFormNumeric={setForm}
          nameInputNumeric={nameInputNumeric}
          setNameInputNumeric={setNameInputNumeric}
        />
      )}

      {modalEditClient && (
        <ModalEditClientes
          modalEditClient={modalEditClient}
          setModalEditClient={setModalEditClient}
          dataCabecera={dataCabecera}
          updateCanalVenta={updateCanalVenta}
        />
      )}

      {confirmUngroup &&
        <ConfirmUngroup 
          handleOpen={confirmUngroup}
          handleClose={handleClose}
          productUngroup={productUngroup}
          actualizarProducto={actualizarProducto}
      />}
    </Grid>
  );
};

const ListasCuentasSelect = ({ dataCabecera, setIsSeparacionCuentas, handleCloseSepararProductos, separarCuentas, eliminarPedidosVacios, isConfirmarSeparacion, setIsConfirmarSeparacion, getDataCabecera }) => {
  const { push } = useHistory();
  const [openModal, setOpenModal] = useState(false)
  const { closeOptionsAdmin, dataLocalContext, setDataLocalContext } = useAdminContext();
  const { setLoader } = useContext(Context);
  const estacion = JSON.parse(localStorage.getItem("Estacion") || '{}')
  const [cuentasSeleccionadas, setCuentasSeleccionadas] = useState(
    dataLocalContext?.PEDIDOS_SELECT || []
  );
  const [openModalTeclado, setOpenModalTeclado] = useState(null);
  const [nroNuevasCuentas, setNroNuevasCuentas] = useState({
    NUEVAS_CUENTAS: 0,
  });
  const [nameInputNumeric, setNameInputNumeric] = useState("");

  // LOGICA DE SEPARACION CUENTAS
  const traerCuentas = () => {
    push(frontPath.SALON_ADMIN);
  };


  const crearCuentas = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 386,
      params: { 
        CANTIDAD: nroNuevasCuentas.NUEVAS_CUENTAS,
        ID_CANAL_VENTA: estacion.ID_CANAL_VENTA,
        ID_ESTACION: estacion.ID_ESTACION,
        ID_TIENDA: estacion.ID_TIENDA,
        ID_TURNO: estacion.ID_TURNO,
        ID_PEDIDO_PADRE: dataCabecera.ID_PEDIDO
      },
      fnOk: (resp) => {
        setNroNuevasCuentas({NUEVAS_CUENTAS: 0})
        setCuentasSeleccionadas([...dataLocalContext?.PEDIDOS_SELECT || [], ...resp.dataList] || [])
        setDataLocalContext({...dataLocalContext, PEDIDOS_SELECT: [...dataLocalContext?.PEDIDOS_SELECT || [], ...resp.dataList]})
        setLoader(false);
      },
    });
  }

  const iniciarSeparacion = () => {
    if (cuentasSeleccionadas.length === 0) return;
    setIsSeparacionCuentas(false);
  };

  const getPedidosSeleccionados = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 384,
      params: { PEDIDOS: cuentasSeleccionadas, ID_TIENDA: dataCabecera.ID_TIENDA },
      fnOk: (resp) => {
        setDataLocalContext({
          ...dataLocalContext,
          PEDIDOS_SELECT: resp.dataList
        })
        setCuentasSeleccionadas(resp.dataList)
        setLoader(false);
      },
    });
  }

  const accionDespuesSeparar = () => {
    handleCloseSepararProductos()
    setDataLocalContext(null)
    closeOptionsAdmin()
  }

  const btnCancelarProductos = () => {
    if (isConfirmarSeparacion) {
      setIsConfirmarSeparacion(false)
      getPedidosSeleccionados()
      getDataCabecera()
      // handleCloseSepararProductos()
    } else {
      let cuentasVacias = cuentasSeleccionadas?.filter(cuenta => JSON.parse(cuenta.PRODUCTOS || '[]').length === 0)
      if (cuentasVacias?.length === 0) {
        getDataCabecera()
        // handleCloseSepararProductos()
        setDataLocalContext(null)
        closeOptionsAdmin()
      } else {
        setOpenModal(true)
        setIsConfirmarSeparacion(false)
      }
    }
  }


  const handleSepararCuentaDelete = (cuenta) => {
    const listCuentas = cuentasSeleccionadas.filter(el => (el.ID !== cuenta.ID) || (el.ID_PEDIDO !== cuenta.ID_PEDIDO))

    if (cuenta.PRODUCTOS) {
      setDataLocalContext({ ...dataLocalContext, PEDIDOS_SELECT: listCuentas })
      setCuentasSeleccionadas(listCuentas)
    } else {
      setLoader(true);
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
        queryId: 418,
        params: { ID_PEDIDO: cuenta.ID_PEDIDO },
        fnOk: (resp) => {
          setLoader(false);
          if (resp.error) {
            let { type, title, message } = resp.error;
            MessageUtil(type, title, message)
          }

          MessageUtil("success", "¡¡¡En Hora Buena!!!", resp.message)
          setDataLocalContext({ ...dataLocalContext, PEDIDOS_SELECT: listCuentas })
          setCuentasSeleccionadas(listCuentas)
        },
      });
    }
  }

  const confirmarSeparacion = () => {
    separarCuentas()
    setIsConfirmarSeparacion(false)
  }

  useEffect(() => {
    nroNuevasCuentas.NUEVAS_CUENTAS && crearCuentas()
  }, [nroNuevasCuentas])

  useEffect(() => {
    if (!isConfirmarSeparacion) {
      if (cuentasSeleccionadas && cuentasSeleccionadas.length !== 0) getPedidosSeleccionados()     
    }
  }, [])

  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Stack direction="row" justifyContent="center" spacing={2}>
        <Button
          disabled={isConfirmarSeparacion}
          variant="outlined"
          onClick={() => {
            setNameInputNumeric("NUEVAS_CUENTAS");
            setOpenModalTeclado(true);
          }}
        >
          <Stack direction="column" spacing={0}>
            <span>{ICON.ADD}</span>
            <span>
              NUEVAS <br /> CUENTAS
            </span>
          </Stack>
        </Button>

        <Button disabled={isConfirmarSeparacion} variant="outlined" onClick={traerCuentas}>
          <Stack direction="column" spacing={0}>
            <span>{ICON.SEARCH}</span>
            <span>
              TRAER <br /> CUENTA
            </span>
          </Stack>
        </Button>
      </Stack>
      <br />
      <Box sx={{ padding: "5px", overflow: "auto", maxHeight: "410px" }}>
        {cuentasSeleccionadas?.map((cuenta, index) => (
          <Card sx={{ padding: "8px", marginBottom: "5px" }} key={index}>
            <Stack direction="row" spacing={2} justifyContent="space-between">
              <Box>
                <Typography variant="h6" component="div">
                  SELECCIONA CUENTA {cuenta.CORRELATIVO}
                </Typography>
                <Stack direction="row" justifyContent="space-between" spacing={2}>
                  <Typography variant="subtitle" component="div">
                    {(cuenta.PRODUCTOS && cuenta.CANTIDAD) || 0} PRODUCTOS
                  </Typography>
                  <Typography variant="subtitle" component="div">
                    TOTAL: S/ {ComponentsUtil.formatMoney(cuenta?.TOTAL || 0)}
                  </Typography>
                </Stack>
              </Box>
              <Controls.ButtonIconComponent
                title={isConfirmarSeparacion ? null : "Eliminar"}
                disabled={isConfirmarSeparacion ? true : false}
                icon={ICON.DELETE}
                onClick={() => handleSepararCuentaDelete(cuenta)}
              />
            </Stack>
          </Card>
        ))}

        <br />
        <Stack
          direction="row"
          spacing={2}
          justifyContent="center"
          alignItems="center"
        >
          <Controls.ButtonComponent
            title="Cancelar"
            className={"button-secondary"}
            onClick={btnCancelarProductos}
          />
          <Controls.ButtonComponent
            title={isConfirmarSeparacion ? "Confirmar" : "Iniciar"}
            className={"button-principal"}
            onClick={() => isConfirmarSeparacion ? confirmarSeparacion() : iniciarSeparacion()}
          />
        </Stack>
      </Box>
      {openModalTeclado && (
        <TecladoNumerico
          openModalTecladoNumerico={openModalTeclado}
          setOpenModalTecladoNumerico={setOpenModalTeclado}
          formNumeric={nroNuevasCuentas}
          setFormNumeric={setNroNuevasCuentas}
          nameInputNumeric={nameInputNumeric}
          setNameInputNumeric={setNameInputNumeric}
        />
      )}
      {openModal && 
      <ModalDeleteCuentasVacias
        openModal={openModal}
        setOpenModal={setOpenModal}
        cuentasSeleccionadas={cuentasSeleccionadas}
        setCuentasSeleccionadas={setCuentasSeleccionadas}
        dataLocalContext={dataLocalContext}
        setDataLocalContext={setDataLocalContext}
        separarCuentas={separarCuentas}
        eliminarPedidosVacios={eliminarPedidosVacios}
        accionDespuesSeparar={accionDespuesSeparar}
        tipoMensaje={1}
        />
      }
    </Grid>
  );
};

const ListasCuentasDesplazables = ({
  dataCabecera,
  updateCanalVenta,
  setProductos,
  precioPedido,
  setIsSeparacionCuentas,
  handleClickProductSepararCuenta,
  pedidoVisible, 
  setPedidoVisible,
  handleCloseSepararProductos,
  separarCuentas,
  eliminarPedidosVacios,
  isConfirmarSeparacion, 
  setIsConfirmarSeparacion,
  getDataCabecera
}) => {
  const {dataLocalContext, setDataLocalContext} = useAdminContext();
  const [cuentasSeleccionadas, setCuentasSeleccionadas] = useState(dataLocalContext?.PEDIDOS_SELECT || []);
  const [numeroPedidoVisible, setNumeroPedidoVisible] = useState(0)
  const [openModal, setOpenModal] = useState(false)
  const [cantidadItems, setCantidadItems] = useState(0)

  //  CARD DE PRODUCTOS - DESCARGA DIRECTA || COMBO
  const ProductoDescargaDirecta = ({ el, index }) => {
    return (
      <>
        <TableRow sx={{ cursor: "pointer" }} onClick={() => handleClickProductSepararCuenta(el, true)}>
          <TableCell sx={{ padding: "5px 16px" }}>
            <span
              style={{
                background: "#EBECFF",
                padding: "8px 10px",
                borderRadius: "5px",
              }}
            >
              {el.CANTIDAD || "01"}
            </span>
          </TableCell>
          <TableCell sx={{ padding: "5px 16px", width: "120px" }}>
            {el.NOMBRE}
            {el.MODIFICADORES &&
              (typeof el.MODIFICADORES === "string"
                ? JSON.parse(el.MODIFICADORES)
                : el.MODIFICADORES
              ).map((modificador, index) => (
                <React.Fragment key={index}>
                  <span key={index}>
                    {(typeof modificador.VARIANTES === "string" ?
                      JSON.parse(modificador?.VARIANTES || '[]') : modificador?.VARIANTES || []).map((variante, index) => (
                        <React.Fragment key={index}>
                          <br />
                          <span>
                            {modificador.NOMBRE_MODIFI} {variante.NOMBRE}{" "}
                            {variante.TIPO === "VARIANTE" && variante.CANTIDAD}{" "}
                            <span style={{ color: "#00930f" }}>
                              {variante.PRECIO !== undefined &&
                                variante.PRECIO !== null &&
                                  variante.PRECIO !== 0 &&
                                `+S/${variante.PRECIO}`}
                            </span>
                          </span>
                        </React.Fragment>
                      ))}
                  </span>
                </React.Fragment>
              ))}
            <Typography
              variant="subtitle2"
              component="div"
              sx={{ display: "flex", gap: "3px", alignItems: "center" }}
              className="css-font-blue-light"
            >
              {el.OBSERVACION && ICON.INFO}
              {el.OBSERVACION}
            </Typography>
          </TableCell>
          <TableCell sx={{ padding: "5px 16px" }}>
            S/{ComponentsUtil.formatMoney(el.SUB_TOTAL)}
          </TableCell>
          <TableCell sx={{ padding: "5px 16px" }}>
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
            </Stack>
          </TableCell>
        </TableRow>
      </>
    );
  };

  const calcularCantItems = () => {
    let cant = 0;
    let arrProductos = JSON.parse(pedidoVisible?.PRODUCTOS || '[]')
    arrProductos.forEach(el => {
      cant += el.CANTIDAD
    })
    setCantidadItems(cant)
  }

  const ProductoCombo = ({el, index}) => {
    return (
      <>
        <TableRow
          sx={{ cursor: "pointer" }}
          onClick={() => handleClickProductSepararCuenta(el, true)}
        >
          <TableCell sx={{ padding: "5px 16px" }}>
            <span
              style={{
                background: "#EBECFF",
                padding: "8px 10px",
                borderRadius: "5px",
              }}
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
            </Stack>
          </TableCell>
        </TableRow>
      </>
    )
  }

  const movePedidos = (value) => {
    setNumeroPedidoVisible(numeroPedidoVisible + value)
  }

  const btnCancelarProductos = () => {
    setIsSeparacionCuentas(true)
    // handleCloseSepararProductos()
    getDataCabecera()    
  }

  const handleConfirmar = () => {
    let cuentasVacias = cuentasSeleccionadas.filter(cuenta => JSON.parse(cuenta.PRODUCTOS || '[]').length === 0)
    if (cuentasVacias.length === 0) {
      setIsSeparacionCuentas(true)
      setIsConfirmarSeparacion(true)
    } else {
      setOpenModal(true)
      setIsConfirmarSeparacion(true)
    }
  }

  useEffect(() => {
    calcularCantItems()
  }, [pedidoVisible])

  useEffect(() => {
    setPedidoVisible(cuentasSeleccionadas[numeroPedidoVisible]);
  }, [])

  useEffect(() => {
    if (numeroPedidoVisible < 0) return setNumeroPedidoVisible(0);
    if (numeroPedidoVisible >= dataLocalContext.PEDIDOS_SELECT.length) return setNumeroPedidoVisible(dataLocalContext.PEDIDOS_SELECT.length)
    setPedidoVisible(cuentasSeleccionadas[numeroPedidoVisible])
  }, [numeroPedidoVisible])

  useEffect(() => {
    setCuentasSeleccionadas(JSON.parse(JSON.stringify(dataLocalContext?.PEDIDOS_SELECT || [])))
  }, [dataLocalContext])

  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper sx={{ display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
            }}
          >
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
                onClick={() => movePedidos(-1)}
              >
                {ICON.KEY_LEFT}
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
                <Typography variant="h6" component="span">
                  {pedidoVisible?.CORRELATIVO}
                </Typography>
              </Box>

              <Box
                sx={{
                  border: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "20%",
                }}
                onClick={() => movePedidos(1)}
              >
                {ICON.KEY_RIGHT}
              </Box>
            </Stack>
          </Box>

          <TableContainer sx={{ height: 430 }} className="scrollbar-box">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ padding: "5px 16px", width: "20px" }}>
                    Cant.
                  </TableCell>
                  <TableCell sx={{ padding: "5px 16px", width: "160px" }}>
                    Productos
                  </TableCell>
                  <TableCell sx={{ padding: "5px 16px" }}>Subtotal</TableCell>
                  <TableCell sx={{ padding: "5px 16px" }}>Total</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {pedidoVisible?.PRODUCTOS ? (
                  JSON.parse(pedidoVisible.PRODUCTOS).map((el, index) => (
                    <React.Fragment key={index}>
                      {el.ID_TIPO_PRODUCTO_VENTA === 4 ? (
                        <ProductoCombo el={el} index={index} />
                      ) : (
                        <ProductoDescargaDirecta el={el} index={index} />
                      )}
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
            <h2 style={{ margin: "0px" }}>ITEMS: {cantidadItems || 0}</h2>
            <h2 style={{ margin: "0px" }}>TOTAL: S/{ComponentsUtil.formatMoney(pedidoVisible.TOTAL) || 0}</h2>
          </Stack>

          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="CANCELAR"
              className={"button-secondary"}
              onClick={() => btnCancelarProductos()}
            />
            <Controls.ButtonComponent
              title="FINALIZAR"
              className={"button-principal"}
              onClick={() => handleConfirmar()}
            />
          </Stack>
        </React.Fragment>
      </Paper>

      {openModal && 
      <ModalDeleteCuentasVacias
        openModal={openModal}
        setOpenModal={setOpenModal}
        cuentasSeleccionadas={cuentasSeleccionadas}
        setCuentasSeleccionadas={setCuentasSeleccionadas}
        dataLocalContext={dataLocalContext}
        setDataLocalContext={setDataLocalContext}
        separarCuentas={separarCuentas}
        eliminarPedidosVacios={eliminarPedidosVacios}
        tipoMensaje={2}
        />
      }
    </Grid>
  );
};

const ModalEditClientes = ({
  modalEditClient,
  setModalEditClient,
  dataCabecera,
  updateCanalVenta,
}) => {
  const { setLoader } = useContext(Context);

  const [canal, setCanal] = useState(dataCabecera.ID_CANAL_VENTA);

  const handleChange = ({ target }) => {
    setCanal(target.value);
  };

  return (
    <Controls.ModalComponent
      handleOpen={modalEditClient}
      handleClose={() => setModalEditClient(false)}
      maxWidth="xs"
      addClass={"tecladoTitle"}
    >
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="subtitle1" component="b">
            Selecciona Canal de Venta
          </Typography>
        </Grid>

        <Grid item xs={12}>
          <Controls.SelectComponent
            label="Selecione"
            list={JSON.parse(dataCabecera.LIST_CANAL_VENTA)}
            onChange={handleChange}
            value={canal}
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
              title="Cancelar"
              className={"button-secondary"}
              onClick={() => setModalEditClient(false)}
            />
            <Controls.ButtonComponent
              title="Confirmar"
              className={"button-principal"}
              onClick={() => {
                updateCanalVenta(canal);
                setModalEditClient(false);
              }}
            />
          </Stack>
        </Grid>
      </Grid>
      <br />
    </Controls.ModalComponent>
  );
};

const ModalDeleteCuentasVacias = ({openModal, setOpenModal, cuentasSeleccionadas, separarCuentas, eliminarPedidosVacios, setDataLocalContext, dataLocalContext, accionDespuesSeparar, tipoMensaje}) => {
  const [cuentasVacias, setCuentasVacias] = useState(0);

  const eliminarCuentasVacias = () => {
    setOpenModal(false);
    let arrIdCuentasVacias = Array.from(cuentasVacias, cuenta => cuenta.ID_PEDIDO);
    let arrPedidosSelect = dataLocalContext.PEDIDOS_SELECT.filter(el => !arrIdCuentasVacias.includes(el.ID_PEDIDO))
    setDataLocalContext({...dataLocalContext, PEDIDOS_SELECT: arrPedidosSelect})
    eliminarPedidosVacios && eliminarPedidosVacios(cuentasVacias)
    accionDespuesSeparar && accionDespuesSeparar();
  };

  const noEliminarCuentasVacias = () => {
    setOpenModal(false);
    eliminarPedidosVacios && eliminarPedidosVacios()
    accionDespuesSeparar && accionDespuesSeparar();
  };

  useEffect(() => {
    let arrCuentasVacias = cuentasSeleccionadas?.filter(
      (cuenta) => JSON.parse(cuenta.PRODUCTOS || "[]").length === 0
    );
    setCuentasVacias(arrCuentasVacias);
  }, []);

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <h3 style={{ textAlign: "center" }}>
          {
            tipoMensaje === 2
            ? <>Existen {cuentasVacias.length || 0} Cuentas vacías. ¿Deseas Eliminarlas?</>
            : <>¿Deseas cancelar la operación?</> 
          }
        </h3>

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
              onClick={() => noEliminarCuentasVacias()}
            />
            <Controls.ButtonComponent
              title="CONFIRMAR"
              className={"button-principal"}
              onClick={() => eliminarCuentasVacias()}
            />
          </Stack>
        </Grid>
      </Grid>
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