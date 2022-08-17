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
import EmisionCredito from "../../components/BoletaElectronica";
import FooterComponent from "../admin/FooterComponent";

export const PagoProductoPage = memo(() => {
  const [productos, setProductos] = useState([]);
  const [productSelect, setProductSelect] = useState(null);
  const [dataCabecera, setDataCabecera] = useState({})
  const {push} = useHistory()
  const { setLoader } = useContext(Context);
  const { id } = useParams();
  const [precioPedido, setPrecioPedido] = useState({ SUBTOTAL: 0, TOTAL: 0, IGV: 0 })
  const [isSend, setIsSend] = useState(null);
  const [isPagado, setIsPagado] = useState(true)

  const toggleDrawer = (newOpen) => () => push(`/pos/caja/caja-toma-pedido/${id}`);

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
          setDataCabecera({ ...resp.dataObject })
          setPrecioPedido({ SUBTOTAL: resp.dataObject.SUB_TOTAL, TOTAL: resp.dataObject.TOTAL, IGV: resp.dataObject.IGV });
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

  // const deleteProducto = (product) => {
  //   setLoader(true)
  //   LoadUtil.loadByQueryId({
  //     url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
  //     queryId: 355,
  //     params: {
  //       ID_PEDIDO: dataCabecera.ID_PEDIDO,
  //       ID_PEDIDO_PRODUCTO: product.ID_PEDIDO_PRODUCTO
  //     },
  //     fnOk: (resp) => {
  //       getProductos()
  //       setLoader(false)
  //       MessageUtil("success", "En hora buena!!", resp.message)
  //     }
  //   });  
  // }

  // const eliminarMultiProductos = (multiProductos, eliminacionMotivo) => {
  //   let arrProductosDelete = [];
  //   multiProductos.forEach((el, index) => arrProductosDelete[index] = { ID_PEDIDO_PRODUCTO: el })
  //   setLoader(true)
  //   LoadUtil.loadByQueryId({
  //     url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
  //     queryId: 360,
  //     params: { ID_PRODUCTOS: arrProductosDelete, ID_PEDIDO: multiProductos.length === 0 ? dataCabecera.ID_PEDIDO : null },
  //     fnOk: (resp) => {
  //       getProductos()
  //       setLoader(false)
  //       MessageUtil("success", "En hora buena!!", resp.message)
  //     }
  //   }); 
  // }

  // const guardarProducto = (product) => {
  //   let saveProduct = {
  //     ID_PEDIDO: dataCabecera.ID_PEDIDO,
  //     ID_DETALLE: 0,
  //     INGREDIENTES: JSON.parse(product.INGREDIENTES) || [],
  //     ID_PRODUCTO: product.ID_PRODUCTO,
  //     NOMBRE: product.NOMBRE,
  //     CANTIDAD: product.CANT || 1,
  //     PRECIO: product.PRECIO || "00",
  //     ONSERVACION: product.OBSERVACION || "",
  //     ID_TIPO_PRODUCTO: 1,
  //     MODIFICADORES: product.MODIFICADORES
  //   }

  //   setLoader(true)
  //   LoadUtil.loadByQueryId({
  //     url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
  //     queryId: 354,
  //     params: {...saveProduct},
  //     fnOk: (resp) => {
  //       getProductos()
  //       setLoader(false)
  //       MessageUtil("success", "En hora buena!!", resp.message)
  //     }
  //   });  
  // }

  // const actualizarProducto = (product = productos[productSelect.index], cantidad = null) => {
  //   product.MODIFICADORES && product.MODIFICADORES.forEach(modificador => {
  //     if (!modificador.CANTIDAD) return;
  //     modificador.ID_PRODUCTO = product.ID_PRODUCTO
  //     modificador.VARIANTES.forEach(variante => {
  //       variante.CANTIDAD = modificador.CANTIDAD[variante.ID_VARIANTE]
  //       variante.ID_PRODUCTO = product.ID_PRODUCTO
  //     })
  //   })

  //   let updateProduct = {
  //     ID_PEDIDO: 0,
  //     ID_DETALLE: 0,
  //     ID_PRODUCTO: product.ID_PRODUCTO,
  //     NOMBRE: product.NOMBRE,
  //     CANTIDAD: cantidad || parseInt(product.CANT) || 1,
  //     PRECIO: product.PRECIO || "100.00",
  //     ONSERVACION: product.OBSERVACION || "",
  //     ID_TIPO_PRODUCTO: product.MODIFICADORES && product.MODIFICADORES.length > 0 ? 2 : 1,
  //     MODIFICADORES: product.MODIFICADORES
  //   } 
  // }

  // const updateCanalVenta = (canal) => {
  //   setLoader(true)
  //   LoadUtil.loadByQueryId({
  //     url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
  //     queryId: 357,
  //     params: {
  //       ID_PEDIDO: dataCabecera.ID_PEDIDO,
  //       ID_CANAL_VENTA: canal
  //     },
  //     fnOk: (resp) => {
  //       setLoader(false)
  //       if (resp.error) {
  //         let { type, title, message } = JSON.parse(resp.error);
  //         return MessageUtil(type, title, message)
  //       }
        
  //       getDataCabecera()
  //       MessageUtil('success', "En Hora Buena!!!", resp.message)
  //     }
  //   });  
  // }

  // const sendProductos = () => {
  //   setLoader(true)
  //   LoadUtil.loadByQueryId({
  //     url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
  //     queryId: 358,
  //     params: {ID_PEDIDO: dataCabecera.ID_PEDIDO},
  //     fnOk: (resp) => {
  //       setLoader(false)
  //       getProductos()
  //       setProductSelect(null)
  //       MessageUtil('success', "En Hora Buena!!!", resp.message)
  //     }
  //   });  
  // }

  // const actualizarEstadoPedido = (idEstadoPedido) => {
  //   setLoader(true)
  //   LoadUtil.loadByQueryId({
  //     url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
  //     queryId: 362,
  //     params: {ID_PEDIDO: dataCabecera.ID_PEDIDO, ID_ESTADO_PEDIDO: idEstadoPedido},
  //     fnOk: (resp) => {
  //       setLoader(false)
  //       MessageUtil('success', "En Hora Buena!!!", resp.message)
  //     }
  //   });  
  // }

  // const aplicarDescuento = (descuento = 15) => {
  //   LoadUtil.loadByQueryId({
  //     url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
  //     queryId: 361,
  //     params: { ID_PEDIDO: dataCabecera.ID_PEDIDO, DESCUENTO: descuento / 100 },
  //     fnOk: (resp) => {
  //       setLoader(false)
  //       MessageUtil("success", "En hora buena!!", resp.message)
  //       getProductos()
  //     }
  //   });  
  // }

  useEffect(() => {
    getDataCabecera()
  }, [])
    
  // return (
  //   <IndexLayout footerBar={<FooterComponent idPedido={dataCabecera.ID_PEDIDO} />} headerBar={headerBar}>
  //     <Grid container spacing={1}>
  //       <RealizarPago
  //         productos={productos}
  //         setProductos={setProductos}
  //         setProductSelect={setProductSelect}
  //         productSelect={productSelect}
  //         actualizarProducto={actualizarProducto}
  //         deleteProducto={deleteProducto}
  //         dataCabecera={dataCabecera}
  //         updateCanalVenta={updateCanalVenta}
  //         sendProductos={sendProductos}
  //         eliminarMultiProductos={eliminarMultiProductos}
  //         precioPedido={precioPedido}
  //         aplicarDescuento={aplicarDescuento}
  //         actualizarEstadoPedido={actualizarEstadoPedido}
  //         isSend={isSend}
  //       />
  //       {
  //         isPagado === true && dataCabecera.ID_ESTADO === 5 
  //         ? <EmisionCredito setIsPagado={setIsPagado} dataCabecera={dataCabecera} isPagado={isPagado} />
  //         : <ProcesoPago 
  //           precioPedido={precioPedido}
  //           dataCabecera={dataCabecera}
  //           setIsPagado={setIsPagado}
  //           isPagado={isPagado}
  //           getDataCabecera={getDataCabecera}
  //         />
  //       }

  //     </Grid>
  //   </IndexLayout>
  // );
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
          isPagado === true && dataCabecera.ID_ESTADO === 5 
          ? <EmisionCredito setIsPagado={setIsPagado} dataCabecera={dataCabecera} isPagado={isPagado} />
          : <ProcesoPago 
            precioPedido={precioPedido}
            dataCabecera={dataCabecera}
            setIsPagado={setIsPagado}
            getDataCabecera={getDataCabecera}
          />
        }

      </Grid>
    </IndexLayout>
  );
});
