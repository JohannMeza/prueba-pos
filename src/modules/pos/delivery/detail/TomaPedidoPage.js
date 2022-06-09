import React, { useEffect, useState, useContext, memo } from "react";
import { useHistory } from "react-router-dom";
import { Context } from "../../../../framework/layout/ContainerLayout";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  Stack,
  TableRow,
  TablePagination,
  Paper,
  Box,
  Grid,
  ButtonGroup,
  Typography,
} from "@mui/material";
import { useForm } from "../../../../hooks/useForm";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../../EnvConstants";
import { DateUtil } from "../../../../util/DateUtil";
import Controls from "../../../../framework/components/Controls";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import { List_Filtros } from "../../../../constants/combosConstants";
import { MessageUtil } from "../../../../util/MessageUtil";
import TomaPedido from "../../components/TomaPedido";
import CategorySubcategory from "../../components/CategorySubcategory";

export const TomaPedidoPage = memo(() => {
  //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
  const [form, handleInputChange, reset, setData] = useForm({
    ID_TIENDA: 0,
    DESDE: DateUtil.getFirstDate,
    HASTA: DateUtil.getDateFormat(0),
    ID_TIENDA_AREA_ALMACEN: 0,
    ID_ESTADO: 1,
  });
  const [list, setList] = useState([]);
  const [pagination, setPagination] = useState({
    rowsPerPage: 10,
    page: 0,
    total: 0,
  });
  const [ambiente, setAmbiente] = useState(1);
  const { push } = useHistory();

  const programarPedido = () => {
    push(`/pos/delivery/delivery-programar-pedido`);
  };

  const footerBar = (
    <Stack
      spacing={1}
      justifyContent="flex-start"
      alignItems="center"
      direction="row"
    >
      <Box sx={{ width: "85%" }}>
        <Stack
          spacing={1}
          justifyContent="flex-start"
          alignItems="center"
          direction="row"
          sx={{ p: 1, overflowX: "auto" }}
        >
          <Box
            sx={{
              minWidth: "155px",
              minHeight: "35px",
              border: 1,
              borderColor: "white",
              textAlign: "center",
              alignItems: "center",
            }}
            onClick={programarPedido}
          >
            <Typography sx={{ marginTop: "5px" }}> PROGRAMAR </Typography>
          </Box>
          <Box
            sx={{
              minWidth: "155px",
              minHeight: "35px",
              border: 1,
              borderColor: "white",
              textAlign: "center",
              alignItems: "center",
            }}
            onClick={() =>
              MessageUtil("warning", "Advertencia", "Trabajando...")
            }
          >
            <Typography sx={{ marginTop: "5px" }}> UNIR CUENTA </Typography>
          </Box>
          <Box
            sx={{
              minWidth: "155px",
              minHeight: "35px",
              border: 1,
              borderColor: "white",
              textAlign: "center",
              alignItems: "center",
            }}
            onClick={() =>
              MessageUtil("warning", "Advertencia", "Trabajando...")
            }
          >
            <Typography sx={{ marginTop: "5px" }}> TRANSFERIR P. </Typography>
          </Box>
          <Box
            sx={{
              minWidth: "155px",
              minHeight: "35px",
              border: 1,
              borderColor: "white",
              textAlign: "center",
              alignItems: "center",
            }}
            onClick={() =>
              MessageUtil("warning", "Advertencia", "Trabajando...")
            }
          >
            <Typography sx={{ marginTop: "5px" }}> SEPARACION </Typography>
          </Box>
        </Stack>
      </Box>
      <Box sx={{ width: "15%" }}>
        <Stack
          spacing={1}
          justifyContent="flex-start"
          alignItems="center"
          direction="row"
          sx={{ p: 1 }}
        >
          <Box
            sx={{
              width: "155px",
              height: "35px",
              border: 1,
              backgroundColor: "white",
              color: "#00011F",
              textAlign: "center",
              alignItems: "center",
            }}
          >
            {" "}
            <Typography sx={{ marginTop: "5px" }}>
              {" "}
              NUEVO PEDIDO{" "}
            </Typography>{" "}
          </Box>
        </Stack>
      </Box>
    </Stack>
  );

  return (
    <IndexLayout footerBar={footerBar}>
      <Grid container spacing={1}>
        <TomaPedido />
        <CategorySubcategory />
      </Grid>
    </IndexLayout>
  );
});
