import React, { memo, useEffect, useState, useContext } from "react";
import { Box, Grid, Stack } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TomaPedido from "../../components/TomaPedido";
import FooterComponent from "../admin/FooterComponent";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import { useHistory } from "react-router";
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { MessageUtil } from '../../../../util/MessageUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { Context } from "../../../../framework/layout/ContainerLayout";
import { useParams } from "react-router-dom";
import FechaEntregaPedido from "../../components/FechaEntregaPedido";
import { frontPath } from "../../../../constants/path";

export const ProgramarPedidoPage = memo(() => {
  const [productos, setProductos] = useState([]);
  const [productSelect, setProductSelect] = useState(null);
  const [dataCabecera, setDataCabecera] = useState({});
  const {push, goBack} = useHistory()
  const { setLoader } = useContext(Context);
  const { id } = useParams();
  const [precioPedido, setPrecioPedido] = useState({ SUBTOTAL: 0, TOTAL: 0 });
  const [isSend, setIsSend] = useState(null);

  // VARIABLES DE COMBO
  const [comboSelect, setComboSelect] = useState(null);
  const [listProductsSelect, setListProductsSelect] = useState([]);
  const [precioCombo, setPrecioCombo] = useState({ TOTAL_COMBO: 0, TOTAL_ORDEN: 0 });


  // #### VALORES QUE CAMBIA POR MODULO ####
  const toggleDrawer = () => goBack()
  const pagarPedido = () => push(`${frontPath.DELIVERY_PAGOS_PEDIDO}/${dataCabecera.ID_PEDIDO}`)
  const redirigirPedido = () => push(`${frontPath.DELIVERY_ADMIN}`)
  const estacion = JSON.parse(localStorage.getItem("Estacion") || '{}')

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
    if (productosAñadidos.length !== 0) {
      let arrProducts = productosAñadidos;
      arrProducts.forEach(product => {
        if (product.MODIFICADORES_ADD) {
          product.MODIFICADORES = JSON.parse(product.MODIFICADORES_ADD)
          
          product.MODIFICADORES.forEach(modificador => {
            modificador.VARIANTES = JSON.parse(modificador.VARIANTES);
          })
        };
      })   
      setProductos([...arrProducts]) 
    }
  }

  const getDataCabecera = () => {
    if (!estacion.ID_ESTACION || typeof estacion === "string") return alert("No hay estacion")
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 351,
      params: { ID_PEDIDO: id },
      fnOk: (resp) => {
        let idTienda = estacion.ID_TIENDA;
        setDataCabecera({ ...resp.dataObject, ID_TIENDA: idTienda });
        setPrecioPedido(JSON.parse(resp.dataObject.TOTAL_PEDIDO)[0] || []);
        getProductos(resp.dataObject.ID_CANAL_VENTA, idTienda);
        delete dataCabecera.PRODUCTOS;
        setLoader(false);
      },
    });
  };

  const getProductos = (idCanalVenta = dataCabecera.ID_CANAL_VENTA, idTienda = dataCabecera.ID_TIENDA) => {

    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 369,
      params: { ID_PEDIDO: id, ID_CANAL_VENTA: idCanalVenta, ID_TIENDA: idTienda },
      fnOk: (resp) => {
        setProductos(resp.dataList || []);
        setIsSend(Array.from(resp.dataList, (el) => el.FLG_ENVIADO === true).includes(false)? false: true);
        agregarModificadores(resp.dataList)
        setLoader(false);
      }
    });
  };

  const deleteProducto = (event, product) => {
    event.stopPropagation()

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
        ID_PEDIDO: dataCabecera.ID_PEDIDO
      },
      fnOk: (resp) => {
        if (multiProductos.length === 0) {
          push(frontPath.DELIVERY_ADMIN);
        } else {
          getProductos();
        }
        setLoader(false);
        MessageUtil("success", "En hora buena!!", resp.message);
      },
    });
  };

  const actualizarProducto = (
    product = JSON.parse(JSON.stringify(productos[productSelect.index])),
    cantidad = null,
  ) => {
    let variantes = [];
    let modificadores = [];
    let SIN = [];
    let subtotal = 0;
    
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
            variante.COMPOSICION_VARIANTE && typeof variante.COMPOSICION_VARIANTE === "string"
              ? JSON.parse(variante.COMPOSICION_VARIANTE) 
              : variante.COMPOSICION_VARIANTE;
          variante.ID_VARIANTE ? variantes.push(variante) : SIN.push(variante);
        });
      });    

    variantes.forEach(variante => { // calcular el subtotal
      subtotal += (variante.PRECIO * variante.CANTIDAD)
    })

    let updateProduct = {
      ID_PEDIDO: dataCabecera.ID_PEDIDO,
      ID_PEDIDO_PRODUCTO: product.ID_PEDIDO_PRODUCTO,
      INGREDIENTES: product.CONFIGURACION_VENTA !== "Sin Configuracion de venta"
        ? JSON.parse(product.CONFIGURACION_VENTA)
        : [],
      MODIFICADORES: modificadores,
      SIN: SIN,
      VARIANTES: variantes,
      CANTIDAD: cantidad || parseInt(product.CANT) || 1,
      OBSERVACION: product.OBSERVACION || "",
      SUBTOTAL: subtotal + product.PRECIO_BASE,
      TOTAL: (subtotal + product.PRECIO_BASE) * (cantidad || parseInt(product.CANT) || 1),
    };
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 363,
      params: { ...updateProduct },
      fnOk: (resp) => {
        getProductos();
        agregarModificadores()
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
        ID_PEDIDO: data.ID_PEDIDO
      },
      fnOk: (resp) => {
        MessageUtil("success", "En hora buena!!", resp.message);
        setLoader(false);
      },
    });
  }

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
        getProductos();
        setLoader(false);
      },
    });
  };

  const updateCanalVenta = (canal) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 357,
      params: {
        ID_PEDIDO: dataCabecera.ID_PEDIDO,
        ID_CANAL_VENTA: canal,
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

  const aplicarDescuento = ({ DESCUENTO, ID_PEDIDOS_DESCUENTOS }) => {
    setLoader(true);

    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 361,
      params: { 
        ID_PEDIDO: dataCabecera.ID_PEDIDO, 
        ID_CANAL_VENTA: dataCabecera.ID_CANAL_VENTA,
        ID_TIENDA: dataCabecera.ID_TIENDA,
        DESCUENTO,
        ID_PEDIDOS_DESCUENTOS
      },
      fnOk: (resp) => {
        MessageUtil("success", "En hora buena!!", resp.message);
        getDataCabecera();
        setLoader(false);
      },
    });
  };

  useEffect(() => {
    getDataCabecera();
  }, []);

  useEffect(() => {
    if (!productSelect) return
    setPrecioCombo({
      ...precioCombo,
      TOTAL_ORDEN: precioPedido.TOTAL
    })
  }, [productSelect]);

  return (
    <IndexLayout footerBar={<FooterComponent idPedido={dataCabecera.ID_PEDIDO} />} headerBar={headerBar}>
      <Grid container spacing={1}>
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
          actualizarCantProducto={actualizarCantProducto}
        />
        <FechaEntregaPedido dataCabecera={dataCabecera} toggleDrawer={toggleDrawer} redirigirPedido={redirigirPedido} getDataCabecera={getDataCabecera} />
      </Grid>
    </IndexLayout>
  );
});
