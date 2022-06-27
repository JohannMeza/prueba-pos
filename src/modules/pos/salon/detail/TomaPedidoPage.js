import React, { memo, useEffect, useState } from "react";
import { Grid } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TomaPedido from "../../components/TomaPedido";
import CategorySubcategory from "../../components/CategorySubcategory";
import FooterComponent from "../admin/FooterComponent";

export const TomaPedidoPage = memo(() => {
  const [productos, setProductos] = useState([])

  return (
    <IndexLayout footerBar={<FooterComponent />}>
    <Grid container spacing={1}>
        <TomaPedido
          productos={productos}
          setProductos={setProductos}
        />
        <CategorySubcategory
          productos={productos}
          setProductos={setProductos}
        />
      </Grid>
    </IndexLayout>
  );
});
