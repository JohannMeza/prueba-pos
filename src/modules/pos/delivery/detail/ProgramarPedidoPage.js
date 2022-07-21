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

export const ProgramarPedidoPage = memo(() => {
  const [productos, setProductos] = useState([]);
  const [productSelect, setProductSelect] = useState(null);
  const [dataCabecera, setDataCabecera] = useState({})
  const {push} = useHistory()
  const [precioPedido, setPrecioPedido] = useState({ SUBTOTAL: 0, TOTAL: 0 })
  const [isSend, setIsSend] = useState(null);
  const { setLoader } = useContext(Context);
  const { id } = useParams();

  const toggleDrawer = (newOpen) => () => {
    push(`/pos/delivery/delivery-toma-pedido/${dataCabecera.ID_PEDIDO}`)
  };

  const headerBar = 
  <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
      <Box sx={{ width: '58px', height: '40px', borderRadius: '10px', textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "white", color: '#00011F'}} onClick={toggleDrawer(false)}>  { ICON.BACK } </Box> 
      <Box sx={{ textTransform: "uppercase" }}>{dataCabecera.NOMBRE_CANAL_VENTA}</Box>
  </Stack>;

  const handleClickPagar = () => {
    push(`/pos/delivery/delivery-pagos-pedido`);
  }

  const getDataCabecera = () => {
    setLoader(true)
    LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
        queryId: 351,
        params: { ID_PEDIDO: id },
        fnOk: (resp) => {
          setLoader(false)
          setDataCabecera({ ...resp.dataObject })
          setPrecioPedido(JSON.parse(resp.dataObject.TOTAL_PEDIDO)[0] || [])
          getProductos(resp.dataObject.ID_CANAL_VENTA)
          delete dataCabecera.PRODUCTOS
        }
    });  
  }

  const getProductos = (idCanalVenta = dataCabecera.ID_CANAL_VENTA) => {
    setLoader(true)
    LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
        queryId: 369,
        params: { ID_PEDIDO: id, ID_CANAL_VENTA: idCanalVenta },
        fnOk: (resp) => {
          setLoader(false)
          setProductos(resp.dataList || [])
          setIsSend(Array.from(resp.dataList, el => el.FLG_ENVIADO === true).includes(false) ? false : true)
        }
    });  
  }

  const deleteProducto = (product) => {
    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 355,
      params: {
        ID_PEDIDO: dataCabecera.ID_PEDIDO,
        ID_PEDIDO_PRODUCTO: product.ID_PEDIDO_PRODUCTO
      },
      fnOk: (resp) => {
        setLoader(false)
        getProductos()
        MessageUtil("success", "En hora buena!!", resp.message)
      }
    });  
  }

  const guardarProducto = (product) => {
    let saveProduct = {
      ID_PEDIDO: dataCabecera.ID_PEDIDO,
      ID_DETALLE: 0,
      INGREDIENTES: JSON.parse(product.INGREDIENTES) || [],
      ID_PRODUCTO: product.ID_PRODUCTO,
      NOMBRE: product.NOMBRE,
      CANTIDAD: product.CANT || 1,
      PRECIO: product.PRECIO || "00",
      ONSERVACION: product.OBSERVACION || "",
      ID_TIPO_PRODUCTO: 1,
      MODIFICADORES: product.MODIFICADORES
    }

    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 354,
      params: {...saveProduct},
      fnOk: (resp) => {
        setLoader(false)
        MessageUtil("success", "En hora buena!!", resp.message)
      }
    });  
  }

  const actualizarProducto = (product = productos[productSelect.index], cantidad = null) => {
    product.MODIFICADORES && product.MODIFICADORES.forEach(modificador => {
      if (!modificador.CANTIDAD) return;
      modificador.ID_PRODUCTO = product.ID_PRODUCTO
      modificador.VARIANTES.forEach(variante => {
        variante.CANTIDAD = modificador.CANTIDAD[variante.ID_VARIANTE]
        variante.ID_PRODUCTO = product.ID_PRODUCTO
      })
    })

    let updateProduct = {
      ID_PEDIDO: 0,
      ID_DETALLE: 0,
      ID_PRODUCTO: product.ID_PRODUCTO,
      NOMBRE: product.NOMBRE,
      CANTIDAD: cantidad || parseInt(product.CANT) || 1,
      PRECIO: product.PRECIO || "100.00",
      ONSERVACION: product.OBSERVACION || "",
      ID_TIPO_PRODUCTO: product.MODIFICADORES && product.MODIFICADORES.length > 0 ? 2 : 1,
      MODIFICADORES: product.MODIFICADORES
    } 
  }

  const updateCanalVenta = (canal) => {
    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 357,
      params: {
        ID_PEDIDO: dataCabecera.ID_PEDIDO,
        ID_CANAL_VENTA: canal
      },
      fnOk: (resp) => {
        setLoader(false)
        if (resp.error) {
          let { type, title, message } = JSON.parse(resp.error);
          return MessageUtil(type, title, message)
        }
        
        getProductos()
        MessageUtil('success', "En Hora Buena!!!", resp.message)
      }
    });  
  }

  useEffect(() => {
    getDataCabecera()
  }, [])
  return (
    <IndexLayout footerBar={<FooterComponent idPedido={dataCabecera.ID_PEDIDO} />} headerBar={headerBar}>
      <Grid container spacing={1}>
        <TomaPedido 
          productos={productos}
          setProductos={setProductos}
          setProductSelect={setProductSelect}
          productSelect={productSelect}
          actualizarProducto={actualizarProducto}
          deleteProducto={deleteProducto}
          dataCabecera={dataCabecera}
          updateCanalVenta={updateCanalVenta}
          precioPedido={precioPedido}
          isSend={isSend}
        />
        <FechaEntregaPedido dataCabecera={dataCabecera} />
      </Grid>
    </IndexLayout>
  );
});
