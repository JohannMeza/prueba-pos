import React, { memo, useEffect, useState, useContext } from "react";
import { Box, Grid, Stack } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TomaPedido from "../../components/TomaPedido";
import CategorySubcategory from "../../components/CategorySubcategory";
import ModificadoresVariantes from "../../components/ModificadoresVariantes";
import FooterComponent from "../admin/FooterComponent";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import { useHistory } from "react-router";
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { MessageUtil } from '../../../../util/MessageUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { Context } from "../../../../framework/layout/ContainerLayout";
import { useParams } from "react-router-dom";

const productsDb = [
  {
    "ID_PEDIDO": "002",
    "ID_DETALLE": "002",
    "ID_PRODUCTO": 1,
    "NOMBRE": "acaramelados",
    "CANTIDAD": 5,
    "PRECIO": "100.00",
    "OBSERVACION": "observ",
    "ID_TIPO_PRODUCTO": 2,
    "MODIFICADORES": []
  },
  {
    "ID_PEDIDO": "002",
    "ID_DETALLE": "002",
    "ID_PRODUCTO": 1,
    "NOMBRE": "acaramelados",
    "CANTIDAD": 3,
    "PRECIO": "100.00",
    "OBSERVACION": "observ",
    "ID_TIPO_PRODUCTO": 2,
    "MODIFICADORES": [
      {
        "ID_MODIFICADOR": 28,
        "NOMBRE_MODIFI": "Pan",
        "DESCRIPCION_MODIFI": "1",
        "NUMERO_VARIANTES": 4,
        "INGRESO_CANT": false,
        "VARIANTES_OBLIGATORIAS": true,
        "CANT_INGRESADA": 1,
        "ID_PRODUCTO": 1,
        "VARIANTES": []
      },
      {
        "ID_MODIFICADOR": 31,
        "NOMBRE_MODIFI": "Sopa",
        "DESCRIPCION_MODIFI": "Sopa de casa",
        "NUMERO_VARIANTES": 5,
        "INGRESO_CANT": true,
        "VARIANTES_OBLIGATORIAS": true,
        "CANT_INGRESADA": 4,
        "ID_PRODUCTO": 1,
        "VARIANTES": [
          {
            "ID_VARIANTE": 45,
            "NOMBRE": "Sopa verde",
            "INGRESO_CANT": true,
            "CANTIDAD": 2,
            "ID_PRODUCTO": 1
          },
          {
            "ID_VARIANTE": 44,
            "NOMBRE": "Sopa verde",
            "INGRESO_CANT": true,
            "CANTIDAD": 2,
            "ID_PRODUCTO": 1
          }
        ]
      }
    ]
  },
]

export const TomaPedidoPage = memo(() => {
  const [productos, setProductos] = useState([]);
  const [productSelect, setProductSelect] = useState(null);
  const [dataCabecera, setDataCabecera] = useState({})
  const {push} = useHistory()
  const { setLoader } = useContext(Context);
  const { id } = useParams();

  const toggleDrawer = (newOpen) => () => {
    push("/pos/delivery/delivery-admin")
  };

  const headerBar = 
  <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
      <Box sx={{ width: '58px', height: '40px', borderRadius: '10px', textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "white", color: '#00011F'}} onClick={toggleDrawer(false)}>  { ICON.BACK } </Box> 
      <Box>  DELIVERY </Box>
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
        setDataCabecera({})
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

  useEffect(() => {
    getProductos()
  }, [])

  return (
    <IndexLayout footerBar={<FooterComponent />} headerBar={headerBar}>
      <Grid container spacing={1}>
        <TomaPedido
          productos={productos}
          setProductos={setProductos}
          setProductSelect={setProductSelect}
          productSelect={productSelect}
          actualizarProducto={actualizarProducto}
          deleteProducto={deleteProducto}
          dataCabecera={dataCabecera}
        />
        {productSelect ? (
          <ModificadoresVariantes
            productos={productos}
            setProductos={setProductos}
            productSelect={productSelect}
            setProductSelect={setProductSelect}
            guardarProducto={guardarProducto}
            actualizarProducto={actualizarProducto}
            idCanalVenta={dataCabecera.ID_CANAL_VENTA}
          />
        ) : (
          <CategorySubcategory
            productos={productos}
            setProductos={setProductos}
            guardarProducto={guardarProducto}
            idCanalVenta={dataCabecera.ID_CANAL_VENTA}
          />
        )}
      </Grid>
  
    </IndexLayout>
  );
});

