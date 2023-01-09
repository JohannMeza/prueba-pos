import React, { memo, useEffect, useState, useContext } from "react";
import { Box, Grid, Stack } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import { useHistory } from "react-router";
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { MessageUtil } from '../../../../util/MessageUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { Context } from "../../../../framework/layout/ContainerLayout";
import { useParams } from "react-router-dom";
import RealizarPago from "../../components/RealizarPago";
import ProcesoPago from "../../components/ProcesoPago";
import BoletaElectronica from "../../components/BoletaElectronica";
import FooterComponent from "../admin/FooterComponent";
import { frontPath } from "../../../../constants/path";

export const PagosPedidoPage = memo(() => {
  const [productos, setProductos] = useState([]);
  const [productSelect, setProductSelect] = useState(null);
  const [dataCabecera, setDataCabecera] = useState({})
  const {push, goBack} = useHistory()
  const { setLoader } = useContext(Context);
  const { id } = useParams();
  const [precioPedido, setPrecioPedido] = useState({ SUBTOTAL: 0, TOTAL: 0, IGV: 0 })
  const [isSend, setIsSend] = useState(null);
  const [isPagado, setIsPagado] = useState(true)
  const toggleDrawer = () => goBack();
  const estacion = JSON.parse(localStorage.getItem("Estacion") || '{}')

  const headerBar = 
  <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
      <Box sx={{ width: '58px', height: '40px', borderRadius: '10px', textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "white", color: '#00011F'}} onClick={toggleDrawer}>  { ICON.BACK } </Box> 
      <Box sx={{ textTransform: "uppercase" }}>PAGOS DE PEDIDOS</Box>
  </Stack>;

  const agregarModificadores = (productosAñadidos = productos) => {
    if (productosAñadidos && productosAñadidos.length !== 0) {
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
    setLoader(true)
    LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
        queryId: 351,
        params: { ID_PEDIDO: id },
        fnOk: (resp) => {
          let idTienda = estacion.ID_TIENDA;
          setDataCabecera({ ...resp.dataObject, ID_TIENDA: idTienda });
          setPrecioPedido({ SUBTOTAL: resp.dataObject.SUB_TOTAL, TOTAL: resp.dataObject.TOTAL, IGV: resp.dataObject.IGV });
          console.log({SUBTOTAL: resp.dataObject.SUB_TOTAL, TOTAL: resp.dataObject.TOTAL, IGV: resp.dataObject.IGV})
          getProductos(resp.dataObject.ID_CANAL_VENTA)

          delete dataCabecera.PRODUCTOS
        },
        fnError: (err) => {
          console.log(err)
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
        setProductos(resp.dataList || [])
        resp.dataList && setIsSend(Array.from(resp.dataList, el => el.FLG_ENVIADO === true).includes(false) ? false : true)
        agregarModificadores(resp.dataList)
        setLoader(false)
      },
      fnError: (err) => {
        console.log(err)
      }
    });  
  }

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

  const redigirPedidoPagado = () => {
    push(frontPath.DELIVERY_ADMIN)
  }

  useEffect(() => {
    getDataCabecera()
  }, [])
    
  return (
    <IndexLayout footerBar={<FooterComponent idPedido={dataCabecera.ID_PEDIDO} />} headerBar={headerBar}>
      <Grid container spacing={1}>
        <RealizarPago
          productos={productos}
          setProductos={setProductos}
          setProductSelect={setProductSelect}
          productSelect={productSelect}
          dataCabecera={dataCabecera}
          precioPedido={precioPedido}
          actualizarPedido={actualizarPedido}
          isSend={isSend}
        />
        {
          isPagado === true && dataCabecera.CANCELADO
          ? <BoletaElectronica setIsPagado={setIsPagado} dataCabecera={dataCabecera} isPagado={isPagado} />
          : <ProcesoPago 
            precioPedido={precioPedido}
            dataCabecera={dataCabecera}
            setIsPagado={setIsPagado}
            getDataCabecera={getDataCabecera}
            redigirPedidoPagado={redigirPedidoPagado}
          />
        }

      </Grid>
    </IndexLayout>
  );
});
