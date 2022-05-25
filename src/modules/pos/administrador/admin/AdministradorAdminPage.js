import React, { memo, useState } from "react";
import { Grid } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TomaPedido from "../../components/TomaPedido";
import SeleccionCombos from "../../components/SeleccionCombos";

import CategorySubcategory from "../../components/CategorySubcategory";
import FechaEntregaPedido from "../../components/FechaEntregaPedido";
import EditarEntregaPedido from "../../components/EditarEntregaPedido";
import Modificadores from "../../components/Modificadores";

export const AdministradorAdminPage = memo(() => {    
  // const [back, setBack] = useState()
  const [isTomaPedidos, setIsTomaPedidos] = useState();

  return (
    <IndexLayout>
      <Grid container spacing={1}>
        <TomaPedido setIsTomaPedidos={setIsTomaPedidos} />
        {/* <SeleccionCombos /> */}

        {isTomaPedidos ? 
        <CategorySubcategory />
        : <FechaEntregaPedido />
        }

        {/* <EditarEntregaPedido /> */}
        {/* <Modificadores /> */}
      </Grid>
    </IndexLayout>
  );
});

export default AdministradorAdminPage;