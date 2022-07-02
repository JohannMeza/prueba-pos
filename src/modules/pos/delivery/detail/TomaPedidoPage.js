import React, { memo, useEffect, useState } from "react";
import { Box, Grid, Stack } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TomaPedido from "../../components/TomaPedido";
import CategorySubcategory from "../../components/CategorySubcategory";
import ModificadoresVariantes from "../../components/ModificadoresVariantes";
import FooterComponent from "../admin/FooterComponent";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import { useHistory } from "react-router";

/**
 Productos: [
  Id_Pedido:          1, 
	Id_Detalle:         1, 
	Id_Producto:        1, 
	Nombre:             'Hamburguesa', 
	Cantidad:           1, 
	Precio:             10, 
	Observación:        '', 
	Id_Tipo_Producto:   2,

	Sin: [{
		Id_Producto:      2, 
		Nombre:           Ensalada
	}], 

	Con: [{
		Id_Producto:     3, 
		Nombre:          'Queso'
	}]
*/

   let id_pedido = "002", 
   id_detalle = "002";


export const TomaPedidoPage = memo(() => {
  const [productos, setProductos] = useState([]);
  const [productSelect, setProductSelect] = useState(null);
  const {push} = useHistory()
  
  const toggleDrawer = (newOpen) => () => {
    push("/pos/delivery/delivery-admin")
  };

  const headerBar = 
  <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
      <Box sx={{ width: '58px', height: '40px', borderRadius: '10px', textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "white", color: '#00011F'}} onClick={toggleDrawer(false)}>  { ICON.BACK } </Box> 
      <Box>  DELIVERY </Box>
  </Stack>;

  const guardarProducto = (product) => {
    let saveProduct = {
      ID_PEDIDO: id_pedido,
      ID_DETALLE: id_detalle,
      ID_PRODUCTO: product.ID_PRODUCTO,
      NOMBRE: product.NOMBRE,
      CANTIDAD: product.CANT || 1,
      PRECIO: product.PRECIO || "00",
      ONSERVACION: product.OBSERVACION || "",
      ID_TIPO_PRODUCTO: 1,
      MODIFICADORES: product.MODIFICADORES
    }

    console.log(saveProduct)
  }


  const actualizarProducto = (product = productos[productSelect.index], cantidad = null) => {
    product.MODIFICADORES && product.MODIFICADORES.forEach(modificador => {
      modificador.ID_PRODUCTO = product.ID_PRODUCTO
      modificador.VARIANTES.forEach(variante => {
        variante.CANTIDAD = modificador.CANTIDAD[variante.ID_VARIANTE]
        variante.ID_PRODUCTO = product.ID_PRODUCTO
      })
    })

    let updateProduct = {
      ID_PEDIDO: id_pedido,
      ID_DETALLE: id_detalle,
      ID_PRODUCTO: product.ID_PRODUCTO,
      NOMBRE: product.NOMBRE,
      CANTIDAD: cantidad || parseInt(product.CANT) || 1,
      PRECIO: product.PRECIO || "100.00",
      ONSERVACION: product.OBSERVACION || "",
      ID_TIPO_PRODUCTO: product.MODIFICADORES && product.MODIFICADORES.length > 0 ? 2 : 1,
      MODIFICADORES: product.MODIFICADORES
    }
    
    console.log(updateProduct)
  }


  return (
    <IndexLayout footerBar={<FooterComponent />} headerBar={headerBar}>
      <Grid container spacing={1}>
        <TomaPedido
          productos={productos}
          setProductos={setProductos}
          setProductSelect={setProductSelect}
          productSelect={productSelect}
          actualizarProducto={actualizarProducto}
        />
        {productSelect ? (
          <ModificadoresVariantes
            productos={productos}
            setProductos={setProductos}
            productSelect={productSelect}
            setProductSelect={setProductSelect}
            guardarProducto={guardarProducto}
            actualizarProducto={actualizarProducto}
          />
        ) : (
          <CategorySubcategory
            productos={productos}
            setProductos={setProductos}
            guardarProducto={guardarProducto}
          />
        )}
      </Grid>
  
    </IndexLayout>
  );
});

