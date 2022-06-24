import React, { useState, memo } from "react";
import { useHistory } from "react-router-dom";
import { Grid } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TomaPedido from "../../components/TomaPedido";
import FechaEntregaPedido from "../../components/FechaEntregaPedido";
import FooterComponent from "../admin/FooterComponent";

export const ProgramarPedidoPage = memo(() => {
  const [isSave, setIsSave] = useState(null);
  const { push } = useHistory();


  const handleClickPagar = () => {
    push(`/pos/delivery/delivery-pagos-pedido`);
  }

  const handleClick = () => {
    setIsSave(!isSave)
  };

  return (
    <IndexLayout footerBar={<FooterComponent />}>
      <Grid container spacing={1}>
        <TomaPedido 
          isSave={isSave}
          onClick={handleClickPagar}
        />
        <FechaEntregaPedido 
          onClick={handleClick} 
          isSave={isSave}
        />
      </Grid>
    </IndexLayout>
  );
});
