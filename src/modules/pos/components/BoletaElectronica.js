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
import useAdminContext from "../../../hooks/useAdminContext";
import { AccesoAdminModal } from "./AccesoAdminModal";

const dataInitial = [
  { METODO_PAGO: "EFECTIVO", MONTO: "S/. 100.00" },
  { METODO_PAGO: "TARJETA", MONTO: "S/. 100.00" },
  { METODO_PAGO: "CUPÓN DE CONSUMO", MONTO: "S/. 100.00" },
  { METODO_PAGO: "PUNTOS VIDA", MONTO: "S/. 100.00" },
  { METODO_PAGO: "GIFT CARD PSA", MONTO: "S/. 100.00" },
];

export default function EmisionCredito({
  setIsPagado,
  dataCabecera,
  isPagado,
  eliminado,
  getDocumento
}) {
  const [openModal, setOpenModal] = useState(null);
  const [cliente] = useState(dataCabecera.PEDIDO_PROGRAMADO ? JSON.parse(dataCabecera.PEDIDO_PROGRAMADO)[0]: {});
  const { setLoader } = useContext(Context);
  const [dataEmision, setDataEmision] = useState({});
  const [metodosPagos, setMetodosPagos] = useState([]);
  const [modalConfirmacion, setModalConfirmacion] = useState(false);
  const [modalDelete, setModalDelete] = useState(false);
  const estacion = JSON.parse(localStorage.getItem("Estacion") || '{}')
  const [count, setCountReimpre] = useState(0)
  const {isAdmin, openOptionsAdmin} = useAdminContext();

  const getDocumentoDetalle = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
      queryId: 370,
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

  const impresionDocumento = (option, redirect, isSuccess) => {
    //  ACTUALIZAR CONTADOR DE IMPRESIONES DE DOCUMENTOS POR CADA CLICK
    //  QUITAR EL STATE Y CAMBIAR POR LA CANTIDAD DE LA BD -> CONTADOR_REIMPRESIONES
    if (isSuccess) openOptionsAdmin({});
    MessageUtil("success", "Impresion", "Aquí se debe imprimir el documento")
    getDocumentoDetalle()
    setCountReimpre((count) => count + 1)
  }

  const handleClickImprimir = () => {
    const abrirModalAuth = () => {
      setOpenModal(true)
    }

    // VALIDAR SI NO EXISTE ESTACION
    if (!estacion || !estacion.DOCUMENTOS) return abrirModalAuth()
    // if (isAdmin || (dataEmision.CONTADOR_REIMPRESIONES < estacion.CANTIDAD_DOCUMENTOS || estacion.CANTIDAD_DOCUMENTOS_SIN_LIMITE)) {
    if (isAdmin || (count < estacion.CANTIDAD_DOCUMENTOS || estacion.CANTIDAD_DOCUMENTOS_SIN_LIMITE)) {
      impresionDocumento()
    } else {
      MessageUtil("warning", "Advertencia", "Limite de reimpresiones alcanzadas, inicia sesion como administrador para continuar")
      abrirModalAuth()
    }
  }

  useEffect(() => {
    getDocumentoDetalle();
  }, []);

  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper
        sx={{
          height: "100%",
        }}
      >
        {dataEmision.FLG_CUENTAS_CORRIENTES === false && (
          <>
            <h2 className="css-font-blue" style={{ textAlign: "center" }}>
              {dataEmision.TIPO_EMISION === "BOLETA" ||
              dataEmision.TIPO_EMISION === "BOLETA CON DNI"
                ? "BOLETA"
                : "FACTURA"}{" "}
              ELECTRÓNICA <br /> {dataEmision.SERIE}-{dataEmision.NRO_DOCUMENTO}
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
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
          </>
        )}

        <br />

        <Stack
          direction="row"
          justifyContent="center"
          spacing={1}
          sx={{ padding: "5px 0", gap: "15px" }}
        >
          <Button variant="outlined" onClick={handleClickImprimir}>
            <Stack direction="column" spacing={0}>
              <span>{ICON.PRINT}</span>
              <span>IMPRIMIR</span>
            </Stack>
          </Button>

          <Button disabled={!getDocumento && eliminado} variant="outlined" onClick={() => getDocumento ? getDocumento() : setModalConfirmacion(true)}>
            <Stack direction="column" spacing={0}>
              <span>{getDocumento ? ICON.ASSIGNMENT: ICON.DELETE}</span>
              <span>{getDocumento ? "EMITIR N. CRÉDITO": "ELIMINAR"}</span>
            </Stack>
          </Button>

          <Button disabled={eliminado} variant="outlined" onClick={() => setIsPagado(!isPagado)}>
            <Stack direction="column" spacing={0}>
              <span>{ICON.EDIT}</span>
              <span>EDITAR</span>
            </Stack>
          </Button>
        </Stack>

        {/* {openModal && (
          <ModalEmisionCredito
            openModal={openModal}
            setOpenModal={setOpenModal}
          />
        )} */}

        {openModal && (
          <AccesoAdminModal 
            openModal={openModal} 
            setOpenModal={setOpenModal} 
            options={{}} 
            callback={impresionDocumento}
          />
        )}

        <ModalConfirmacionDelete
          openModal={modalConfirmacion}
          setOpenModal={setModalConfirmacion}
          setOpenModalDelete={setModalDelete}
          dataCabecera={dataCabecera}
          dataEmision={dataEmision}
        />

        <ModalDelete
          openModal={modalDelete}
          setOpenModal={setModalDelete}
          dataCabecera={dataCabecera}
          dataEmision={dataEmision}
        />
      </Paper>

    </Grid>
  );
}

const ModalEmisionCredito = ({ openModal, setOpenModal }) => {
  const [data, setData] = useState(dataInitial);

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="column">
        <h3 style={{ textAlign: "center" }} className="css-font-blue">
          EDICIÓN DE DOCUMENTOS
        </h3>
        <Grid item xs={12}>
          <Grid container spacing={2} direction="row">
            <Grid item xs={3}>
              <Typography
                variant="subtitle1"
                gutterBottom
                component="div"
                sx={{ flexShrink: 0 }}
              >
                Método de Pago:
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Controls.SelectComponent
                list={[{ value: 1, label: "Efectivo" }]}
              />
            </Grid>
          </Grid>

          <br />

          <Grid container spacing={2} direction="row" alignItems="center">
            <Grid item xs={3}>
              <Typography variant="subtitle1" gutterBottom component="div">
                Estado:
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Controls.SelectComponent
                list={[{ value: 1, label: "Por cobrar" }]}
              />
            </Grid>

            <Grid item xs={3}>
              <Controls.ButtonComponent title="AÑADIR" icon={ICON.ADD} />
            </Grid>
          </Grid>
        </Grid>

        <TableContainer
          sx={{ height: 400, overflow: "auto", padding: "0 10px" }}
          className="scrollbar-box"
        >
          <Table sx={{ position: "relative" }}>
            <TableHead
              sx={{ background: "#00497E", position: "sticky", top: "0" }}
            >
              <TableRow>
                <TableCell align="center" className="css-font-white">
                  MÉTODO DE PAGO
                </TableCell>
                <TableCell align="center" className="css-font-white">
                  MONTO
                </TableCell>
                <TableCell
                  align="center"
                  className="css-font-white"
                ></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data &&
                data.map((el, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Controls.InputComponent value={el.METODO_PAGO} />
                    </TableCell>
                    <TableCell>
                      <Controls.InputComponent value={el.MONTO} />
                    </TableCell>
                    <TableCell>
                      <Controls.ButtonIconComponent icon={ICON.DELETE} />
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TableContainer sx={{ paddingLeft: "10px" }}>
          <Table>
            <TableBody>
              <TableRow className="css-bg-stock">
                <TableCell>INGRESADO</TableCell>
                <TableCell colSpan={2}>S/. 1000.00</TableCell>
              </TableRow>
              <TableRow className="css-bg-celeste">
                <TableCell>RESTANTE</TableCell>
                <TableCell colSpan={2}>S/. 00.00</TableCell>
              </TableRow>
              <TableRow sx={{ background: "#01208B" }}>
                <TableCell className="css-font-white">
                  TOTAL DE CONSUMO
                </TableCell>
                <TableCell colSpan={2} className="css-font-white">
                  S/. 1000.00
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        <br />

        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="CANCELAR"
              className={"button-secondary"}
              onClick={() => setOpenModal(false)}
            />
            <Controls.ButtonComponent
              title="CONFIRMAR"
              className={"button-principal"}
              onClick={() => setOpenModal(false)}
            />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};

const ModalConfirmacionDelete = ({
  dataCabecera,
  openModal,
  setOpenModal,
  setOpenModalDelete,
  dataEmision
}) => {
  const { setLoader } = useContext(Context);

  const eliminarDocumento = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 411,
      params: { ID_PEDIDO: dataCabecera.ID_PEDIDO },
      fnOk: (resp) => {
        setLoader(false);

        if (resp.error) {
          let { type, title, message } = JSON.parse(resp.error);
          return MessageUtil(type, title, message)
        }

        MessageUtil('success', '¡En Hora Buena!', resp.message)
      },
      fnError: (err) => {
        console.log(err);
      },
    });
  }

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <h3 style={{ textAlign: "center" }}>
          {" "}
          ¿Deseas eliminar {dataEmision.TIPO_EMISION === "BOLETA" || dataEmision.TIPO_EMISION === "BOLETA CON DNI" ? "BOLETA" : "FACTURA"} Electrónica <br /> {dataEmision.SERIE}-{dataEmision.NRO_DOCUMENTO}?
        </h3>

        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="CANCELAR"
              className={"button-secondary"}
              onClick={() => setOpenModal(false)}
            />
            <Controls.ButtonComponent
              title="CONFIRMAR"
              className={"button-principal"}
              onClick={() => {
                eliminarDocumento()
                setOpenModal(false);
                setOpenModalDelete(true);
              }}
            />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};

const ModalDelete = ({ dataCabecera, openModal, setOpenModal, dataEmision }) => {
  const { push } = useHistory();
  const emitirNotaCredito = () => {
    push(`${frontPath.ADMIN_EMITIR_NOTA_CREDITO}/${dataCabecera.ID_PEDIDO}`);
  };

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <h3 style={{ textAlign: "center" }}>
          {" "}
          {dataEmision.TIPO_EMISION === "BOLETA" || dataEmision.TIPO_EMISION === "BOLETA CON DNI" ? "BOLETA" : "FACTURA"} Electrónica {dataEmision.SERIE}-{dataEmision.NRO_DOCUMENTO} Eliminada con éxito{" "}
        </h3>

        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="VOLVER"
              className={"button-secondary"}
              onClick={() => setOpenModal(false)}
            />
            <Controls.ButtonComponent
              title="EMITIR NOTA C."
              className={"button-principal"}
              onClick={emitirNotaCredito}
            />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};
