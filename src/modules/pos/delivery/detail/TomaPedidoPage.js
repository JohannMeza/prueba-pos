import React, { memo, useEffect, useState } from "react";
import { Box, Grid, Stack } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TomaPedido from "../../components/TomaPedido";
import CategorySubcategory from "../../components/CategorySubcategory";
import ModificadoresVariantes from "../../components/ModificadoresVariantes";
import FooterComponent from "../admin/FooterComponent";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import { useHistory } from "react-router";

export const TomaPedidoPage = memo(() => {
  const [productos, setProductos] = useState([]);
  const [productSelect, setProductSelect] = useState(null);
  const { push } = useHistory()

  const toggleDrawer = (newOpen) => () => {
    push("/pos/delivery/delivery-admin")
};

  const validarProductosDuplicados = () => {
    console.log(productos)
  }

  const headerBar = 
  <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
      <Box sx={{ width: '58px', height: '40px', borderRadius: '10px', textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "white", color: '#00011F'}} onClick={toggleDrawer(false)}>  { ICON.BACK } </Box> 
      <Box>  DELIVERY </Box>
  </Stack>;

  useEffect(() => {
    validarProductosDuplicados()
  }, [productos])

  return (
    <IndexLayout footerBar={<FooterComponent />} headerBar={headerBar}>
      <Grid container spacing={1}>
        <TomaPedido
          productos={productos}
          setProductos={setProductos}
          setProductSelect={setProductSelect}
        />

        {productSelect ? (
          <ModificadoresVariantes
            productos={productos}
            setProductos={setProductos}
            productSelect={productSelect}
            setProductSelect={setProductSelect}
          />
        ) : (
          <CategorySubcategory
            productos={productos}
            setProductos={setProductos}
          />
        )}
      </Grid>
    </IndexLayout>
  );
});
