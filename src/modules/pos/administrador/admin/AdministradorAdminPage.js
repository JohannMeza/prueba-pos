import React, { memo, useState } from "react";
import { Grid } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TomaPedido from "../../components/TomaPedido";
import SeleccionCombos from "../../components/SeleccionCombos";

import CategorySubcategory from "../../components/CategorySubcategory";
import FechaEntregaPedido from "../../components/FechaEntregaPedido";
import EditarEntregaPedido from "../../components/EditarEntregaPedido";
import Modificadores from "../../components/Modificadores";
import ProgramarPedido from "../../components/ProgramarPedido";
import RealizarPago from "../../components/RealizarPago";
import ProcesoPago from "../../components/ProcesoPago";

export const AdministradorAdminPage = memo(() => {    
  // const [back, setBack] = useState()
  const [isTomaPedidos, setIsTomaPedidos] = useState();
  const [back, setBack] = useState()
  return (
    <IndexLayout>
      <Grid container spacing={1}>
        <TomaPedido />
        {/* {
          back 
          ? <RealizarPago />
          : <ProgramarPedido  />
        } */}
        
        <ProcesoPago />

        {/* {isTomaPedidos ? 
        <CategorySubcategory />
        : <Modificadores />
      } */}
      {/* <FechaEntregaPedido /> */}

        {/* <EditarEntregaPedido /> */}
      </Grid>
    </IndexLayout>
  );
});

export default AdministradorAdminPage;