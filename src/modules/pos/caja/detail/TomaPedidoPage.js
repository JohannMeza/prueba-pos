import React, { memo, useEffect, useState, useContext } from "react";
import { Box, Grid, Stack } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TomaPedido from "../components/TomaPedido";
// import CategorySubcategory from "../../components/CategorySubcategory";
// import ModificadoresVariantes from "../../components/ModificadoresVariantes";
import FooterComponent from "../admin/FooterComponent";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import { useHistory } from "react-router";
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { MessageUtil } from '../../../../util/MessageUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { Context } from "../../../../framework/layout/ContainerLayout";
import { useParams } from "react-router-dom";

export const TomaPedidoPage = memo(() => {
  const [productos, setProductos] = useState([]);
  const [productSelect, setProductSelect] = useState(null);
  const [dataCabecera, setDataCabecera] = useState({})
  const {push} = useHistory();
  const { setLoader } = useContext(Context);
  const { id } = useParams();
  const [precioPedido, setPrecioPedido] = useState({ SUBTOTAL: 0, TOTAL: 0 })
  const [tipoPedido, setTipoPedido] = useState('');

  const toggleDrawer = (newOpen) => () => {
    push("/pos/caja/caja-pedido");
  };

  const headerBar = 
    <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
      <Box sx={{ width: '58px', height: '40px', borderRadius: '10px', textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "white", color: '#00011F'}} onClick={toggleDrawer(false)}>  { ICON.BACK } </Box> 
      <Box sx={{ textTransform: "uppercase" }}>CAJA</Box>
    </Stack>;

  const getProductos = () => {
    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 351,
      params: { ID_PEDIDO: id },
      fnOk: (resp) => {
        setLoader(false)
        setDataCabecera({ ...resp.dataObject })
        setProductos(JSON.parse(resp.dataObject.PRODUCTOS) || [])
        setPrecioPedido(JSON.parse(resp.dataObject.TOTAL_PEDIDO)[0] || [])
        delete dataCabecera.PRODUCTOS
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

  const eliminarMultiProductos = (multiProductos, value) => {
    let arrProductosDelete = [];
    multiProductos.forEach((el, index) => arrProductosDelete[index] = { ID_PEDIDO_PRODUCTO: el })
    
    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 360,
      params: { ID_PRODUCTOS: arrProductosDelete, ID_PEDIDO: multiProductos.length === 0 ? dataCabecera.ID_PEDIDO : null },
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
        getProductos()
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

  const sendProductos = () => {
    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 358,
      params: {ID_PEDIDO: dataCabecera.ID_PEDIDO},
      fnOk: (resp) => {
        setLoader(false)
        getProductos()
        setProductSelect(null)
        MessageUtil('success', "En Hora Buena!!!", resp.message)
      }
    });  
  }

  const aplicarDescuento = (descuento = 15) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 361,
      params: { ID_PEDIDO: dataCabecera.ID_PEDIDO, DESCUENTO: descuento / 100 },
      fnOk: (resp) => {
        setLoader(false)
        MessageUtil("success", "En hora buena!!", resp.message)
        getProductos()
      }
    });  
  }

  useEffect(() => {
    getProductos();
  }, []);

  useEffect(() => {
    const newUrl = Array.from(window.location.pathname);
    let url = newUrl.slice(0, 27).join("");
    
    if (url === '/pos/caja/caja-nuevo-pedido')
      setTipoPedido('nuevo');

    if (url === '/pos/caja/caja-toma-pedido/')
      setTipoPedido('editar');
  }, []);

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
          sendProductos={sendProductos}
          eliminarMultiProductos={eliminarMultiProductos}
          precioPedido={precioPedido}
          aplicarDescuento={aplicarDescuento}

          tipoPedido={tipoPedido}
        />
        {/* {productSelect ? (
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
        )} */}
      </Grid> 
  
    </IndexLayout>
  );
});

