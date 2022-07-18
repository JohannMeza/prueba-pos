import React, { memo, useEffect, useState, useContext } from "react";
import { Box, Grid, Stack } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TomaPedido from "../components/TomaPedido";
import CategorySubcategory from "../components/CategorySubcategory";
import ModificadoresVariantes from "../components/ModificadoresVariantes";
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
    alert("Eliminado")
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
    <IndexLayout footerBar={<FooterComponent />} headerBar={headerBar}>
       <Grid container spacing={1}>
        <TomaPedido
          productos={productos}
          setProductos={setProductos}
          productSelect={productSelect}
          setProductSelect={setProductSelect}
          dataCabecera={dataCabecera}
          precioPedido={precioPedido}
          tipoPedido={tipoPedido}
          deleteProducto={deleteProducto}
          
          aplicarDescuento={aplicarDescuento}
        />
        {productSelect ? (
          <ModificadoresVariantes
            productos={productos}
            setProductos={setProductos}
            productSelect={productSelect}
            setProductSelect={setProductSelect}
            dataCabecera={dataCabecera}
          />
        ) : (
          <CategorySubcategory
            productos={productos}
            setProductos={setProductos}
            dataCabecera={dataCabecera}
          />
        )}
      </Grid> 
    </IndexLayout>
  );
});

