import React, { useContext, useEffect, useRef, useState } from "react";
import {
  Button,
  FormControlLabel,
  Grid,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import Controls from "../../../framework/components/Controls";
import { Box } from "@mui/system";
import { ICON } from "../../../framework/components/form/icons/Icons";
import { EnvConstants } from "../../../EnvConstants";
import { LoadUtil } from "../../../framework/util/LoadUtil";
import { Context } from "../../../framework/layout/ContainerLayout";
import { DateUtil } from "../../../util/DateUtil";
import { frontPath } from "../../../constants/path";
import { useHistory } from "react-router";
import { MessageUtil } from "../../../util/MessageUtil";

const dataInitial = [
  { METODO_PAGO: "EFECTIVO", MONTO: "S/. 100.00" },
  { METODO_PAGO: "TARJETA", MONTO: "S/. 100.00" },
  { METODO_PAGO: "CUPÓN DE CONSUMO", MONTO: "S/. 100.00" },
  { METODO_PAGO: "PUNTOS VIDA", MONTO: "S/. 100.00" },
  { METODO_PAGO: "GIFT CARD PSA", MONTO: "S/. 100.00" },
];

export default function NotaCredito({
  setIsPagado,
  dataCabecera,
  isPagado,
}) {
  const { setLoader } = useContext(Context);
  const [dataEmision, setDataEmision] = useState({});
  const [metodosPagos, setMetodosPagos] = useState([]);
  const estacion = JSON.parse(localStorage.getItem("Estacion") || '{}')

  const getDocumentoDetalle = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
      queryId: 412,
      params: { ID_PEDIDO: dataCabecera.ID_PEDIDO },
      fnOk: (resp) => {
        setDataEmision(resp.dataObject);
        setMetodosPagos(JSON.parse(resp?.dataObject?.METODO_PAGOS || "[]"));
        setLoader(false);
      },
      fnError: (err) => {
        console.log(err);
      },
    });
  };

  useEffect(() => {
    getDocumentoDetalle();
  }, [dataCabecera]);

  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper
        sx={{
          height: "100%",
        }}
      >
        <h2 className="css-font-blue" style={{ textAlign: "center" }}>
          NOTA CRÉDITO <br /> {dataEmision.SERIE}-{dataEmision.NRO_DOCUMENTO}
        </h2>

        <br />

        <Grid container spacing={2} direction="column" alignItems="center">
          <TableContainer sx={{ width: 400 }}>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>SERIE</TableCell>
                  <TableCell sx={{ padding: "5px" }}>
                    {dataEmision.SERIE}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>NUMERACION</TableCell>
                  <TableCell sx={{ padding: "5px" }}>
                    {dataEmision.NRO_DOCUMENTO}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>PUNTO DE CAJA</TableCell>
                  <TableCell sx={{ padding: "5px" }}>{estacion.NOMBRE_ESTACION}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>CAJERO (A)</TableCell>
                  <TableCell sx={{ padding: "5px" }}>{dataEmision.NOMBRE_COMPLETO}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>CLIENTE</TableCell>
                  <TableCell sx={{ padding: "5px" }}>{dataEmision.NOMBRE_CLIENTE}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>DNI</TableCell>
                  <TableCell sx={{ padding: "5px" }}>
                    {dataEmision.NRO_IDENTIDAD}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>CONCEPTO</TableCell>
                  <TableCell sx={{ padding: "5px" }}>
                    {dataEmision.CONCEPTO}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>MONTO</TableCell>
                  <TableCell sx={{ padding: "5px" }}>
                    S/{dataEmision.MONTO_PAGAR}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>
                    MÉTODO DE PAGO
                  </TableCell>
                  <TableCell sx={{ padding: "5px" }}>
                    {metodosPagos?.map((el, index) => (
                      <Typography
                        key={index}
                        variant="body2"
                        component="div"
                      >
                        {el.DESCRIPCION}
                      </Typography>
                    ))}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>ESTADO</TableCell>
                  <TableCell sx={{ padding: "5px" }}>
                    {dataEmision.ESTADO}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>
                    FECHA Y HORA
                  </TableCell>
                  <TableCell sx={{ padding: "5px" }}>
                    {new Date(
                      dataEmision.FECHA_MODIFICACION
                    ).toLocaleString()}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>
                    DOC. REFERENCIA
                  </TableCell>
                  <TableCell sx={{ padding: "5px" }}>
                    {dataEmision.NRO_DOC_REFERENCIA}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

        <br />

        <Stack
          direction="row"
          justifyContent="center"
          spacing={1}
          sx={{ padding: "5px 0", gap: "15px" }}
        >
          <Button variant="outlined">
            <Stack direction="column" spacing={0}>
              <span>{ICON.PERSON}</span>
              <span>IMPRIMIR</span>
            </Stack>
          </Button>

          <Button disabled>
            <Stack direction="column" spacing={0}>
              <span>{ICON.PRINT}</span>
              <span>ELIMINAR</span>
            </Stack>
          </Button>

          <Button disabled>
            <Stack direction="column" spacing={0}>
              <span>{ICON.DELETE}</span>
              <span>EDITAR</span>
            </Stack>
          </Button>
        </Stack>
      </Paper>
    </Grid>
  );
}
