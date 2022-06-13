import React, { memo } from "react";
import { Grid } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TomaPedido from "../../components/TomaPedido";
import CategorySubcategory from "../../components/CategorySubcategory";
import FooterComponent from "../admin/FooterComponent";

export const TomaPedidoPage = memo(() => {
  return (
    <IndexLayout footerBar={<FooterComponent />}>
      <Grid container spacing={1}>
        <TomaPedido />
        <CategorySubcategory />
      </Grid>
    </IndexLayout>
  );
});
