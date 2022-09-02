import React, { useEffect, useState, useContext, memo } from "react";
import { useHistory } from "react-router-dom";
import { Stack, Box, Grid, Typography } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import { MessageUtil } from "../../../../util/MessageUtil";
// import TomaPedido from "../../components/TomaPedido";
import TomaPedido from "../components/TomaPedido";
import CategorySubcategory from "../../components/CategorySubcategory";
import FooterComponent from '../admin/FooterComponent';

export const NuevoPedidoPage = memo(() => {
  const { push } = useHistory();
  const [isSave, setIsSave] = useState(true);

  const handleClickPagar = () => {
    console.log("save")
    push(`/pos/caja/caja-pago-producto`);
  }

  return (
    <IndexLayout footerBar={<FooterComponent />}>
      <Grid container spacing={1}>
        <TomaPedido 
          isSave={isSave}
          onClick={handleClickPagar}
        />
        <CategorySubcategory />
      </Grid>
    </IndexLayout>
  );
});
