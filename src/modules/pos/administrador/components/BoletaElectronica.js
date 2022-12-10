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
import Controls from "../../../../framework/components/Controls";
import { Box } from "@mui/system";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import { EnvConstants } from "../../../../EnvConstants";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { Context } from "../../../../framework/layout/ContainerLayout";
import { DateUtil } from "../../../../util/DateUtil";
import { frontPath } from "../../../../constants/path";
import { useHistory } from "react-router";
import { UrlUtil } from '../../../../util/UrlUtil';

const dataInitial = [
  { METODO_PAGO: "EFECTIVO", MONTO: "S/. 100.00" },
  { METODO_PAGO: "TARJETA", MONTO: "S/. 100.00" },
  { METODO_PAGO: "CUPÓN DE CONSUMO", MONTO: "S/. 100.00" },
  { METODO_PAGO: "PUNTOS VIDA", MONTO: "S/. 100.00" },
  { METODO_PAGO: "GIFT CARD PSA", MONTO: "S/. 100.00" },
];

export default function BoletaElectronica({ setIsPagado, dataCabecera, isPagado }) {
  const [openModal, setOpenModal] = useState(null);
  // const [cliente] = useState(dataCabecera.PEDIDO_PROGRAMADO ? JSON.parse(dataCabecera.PEDIDO_PROGRAMADO)[0] : {})
  const { setLoader } = useContext(Context);
  const [documentoDetalle, setDocumentoDetalle] = useState({})
  const [metodosPagos, setMetodosPagos] = useState([])
  const [modalConfirmacion, setModalConfirmacion] = useState(false)
  const [modalDelete, setModalDelete] = useState(false)
  const id = UrlUtil.getLastPath(window.location.pathname);

  const getDocumentoDetalle = () => {
    setLoader(true)
    console.log(id);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
      queryId: 405,
      params: { ID_PEDIDO: id },
      fnOk: ({dataObject}) => {
        console.log(dataObject.DOCUMENTO);
        setDocumentoDetalle(dataObject?.DOCUMENTO);
        setMetodosPagos(dataObject?.METODO_PAGO);
        setLoader(false)
      },
      fnError: (err) => {
        console.log(err)
      }
    });  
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
        <h2 className="css-font-blue" style={{ textAlign: "center" }}>
          {documentoDetalle.TIPO_EMISION === "BOLETA" || documentoDetalle.TIPO_EMISION === "BOLETA CON DNI" ? "BOLETA" : "FACTURA"} ELECTRÓNICA <br /> {documentoDetalle?.N_DOCUMENTO}
        </h2>

        <br />

        <Grid container spacing={2} direction="column" alignItems="center">
          <TableContainer sx={{ width: 400 }}>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>SERIE</TableCell>
                  <TableCell sx={{ padding: "5px" }}>{documentoDetalle?.SERIE}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>NUMERACION</TableCell>
                  <TableCell sx={{ padding: "5px" }}>{documentoDetalle?.NUMERACION}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>PUNTO DE CAJA</TableCell>
                  <TableCell sx={{ padding: "5px" }}>{documentoDetalle?.CAJA}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>CAJERO (A)</TableCell>
                  <TableCell sx={{ padding: "5px" }}>
                    EMILIA VALENZUELA PEREZ
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>CLIENTE</TableCell>
                  <TableCell sx={{ padding: "5px" }}>{}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>DNI</TableCell>
                  <TableCell sx={{ padding: "5px" }}>{}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>CONCEPTO</TableCell>
                  <TableCell sx={{ padding: "5px" }}>{}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>MONTO</TableCell>
                  <TableCell sx={{ padding: "5px" }}>S/{documentoDetalle?.MONTO}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>MÉTODO DE PAGO</TableCell>
                  <TableCell sx={{ padding: "5px" }}>
                    {metodosPagos?.map((row) => (
                        <Typography key={row.ID_TIPO_CANCELACION} variant="body2" component="div">{row.DESCRIPCION}</Typography>
                    ))}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>ESTADO</TableCell>
                  <TableCell sx={{ padding: "5px" }}>{documentoDetalle?.ESTADO}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>FECHA Y HORA</TableCell>
                  <TableCell sx={{ padding: "5px" }}>{documentoDetalle?.FECHA}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <br />

          <Stack
            direction="row"
            justifyContent="space-between"
            spacing={1}
            sx={{ padding: "5px 0" }}
          >
            <Button variant="outlined">
              <Stack direction="column" spacing={0}>
                <span>{ICON.PRINT}</span>
                <span>IMPRIMIR</span>
              </Stack>
            </Button>

            {/* <Button variant="outlined" onClick={() => setModalConfirmacion(true)}>
              <Stack direction="column" spacing={0}>
                <span>{ICON.PRINT}</span>
                <span>ELIMINAR</span>
              </Stack>
            </Button>

            <Button variant="outlined" onClick={() => setIsPagado(!isPagado)}>
              <Stack direction="column" spacing={0}>
                <span>{ICON.DELETE}</span>
                <span>EDITAR</span>
              </Stack>
            </Button> */}
          </Stack>
        </Grid>

        {openModal && (
          <ModalEmisionCredito
            openModal={openModal}
            setOpenModal={setOpenModal}
          />
        )}

        <ModalConfirmacionDelete
          openModal={modalConfirmacion}
          setOpenModal={setModalConfirmacion}
          setOpenModalDelete={setModalDelete}
          dataCabecera={dataCabecera}
        />

        <ModalDelete 
          openModal={modalDelete}
          setOpenModal={setModalDelete}
          dataCabecera={dataCabecera}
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
              <Controls.ButtonComponent title="AÑADIR" icon={ICON.ADD}/>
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

        <TableContainer
          sx={{ paddingLeft: "10px" }}
        >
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
                <TableCell className="css-font-white">TOTAL DE CONSUMO</TableCell>
                <TableCell colSpan={2} className="css-font-white">S/. 1000.00</TableCell>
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

const ModalConfirmacionDelete = ({ dataCabecera, openModal, setOpenModal, setOpenModalDelete }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <h3 style={{ textAlign: "center" }}> ¿Deseas eliminar Boleta Electrónica {dataCabecera.CORRELATIVO}? </h3>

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
                setOpenModal(false)
                setOpenModalDelete(true)
              }}
            />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};

const ModalDelete = ({ dataCabecera, openModal, setOpenModal }) => {
  const { push } = useHistory();
  const emitirNotaCredito = () => {
    push(`${frontPath.ADMIN_EMITIR_NOTA_CREDITO}/${dataCabecera.ID_PEDIDO}`)
  }
  
  return (
    <Controls.ModalComponent
    handleOpen={openModal}
    handleClose={() => setOpenModal(false)}
    maxWidth="xs"
  >
    <Grid container spacing={2} direction="row" justifyContent="center">
      <h3 style={{ textAlign: "center" }}> Boleta Electrónica {dataCabecera.CORRELATIVO} Eliminada con éxito </h3>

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
