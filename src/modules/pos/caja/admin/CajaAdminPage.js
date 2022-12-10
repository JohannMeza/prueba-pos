import React, { memo, useState, useContext } from "react";
import {
  Box,
  Grid,
  Stack,
  Button,
  DialogContent,
  DialogActions,
  Typography,
} from "@mui/material";
import { useHistory } from "react-router";
import { MessageUtil } from '../../../../util/MessageUtil';
import Controls from "../../../../framework/components/Controls";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TecladoNumerico from "../components/TecladoNumerico";
import FooterComponent from "./FooterComponent";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import { BootstrapDialog } from "../../../../framework/components/form/modal/ModalComponent";
import IconButton from "@mui/material/IconButton";
import { Context } from "../../../../framework/layout/ContainerLayout";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../../EnvConstants";
// import ValidarBotonContext from "../context/ValidarBotonContext";
import { useEffect } from "react";

export const CajaAdminPage = () => {
  // const {validate, handleValidate} = useContext(ValidarBotonContext);
  const { setLoader } = useContext(Context);
  const [openKeyboard, setOpenKeyboard] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [form, setForm] = useState({
    ID_TURNO: 0,
    ID_TURNO_TARJETA: 0,
    PRECIO_VENTA: "0",
    PRECIO_COMPRA: "0",
    MONTO_APERTURA_1: "0",
    MONTO_APERTURA_2: "0",
    FLG_ESTADO: true,
  });
  const [nameInputNumeric, setNameInputNumeric] = useState("");
  const { push } = useHistory();

  const save = () => {
    let estacion = JSON.parse(window.localStorage.getItem("Estacion"));
    let data = Object.create(form);

    console.log({
      ID_TURNO: data.ID_TURNO,
      ID_TURNO_TARJETA: data.ID_TURNO_TARJETA,
      ID_ESTACION: estacion?.ID_ESTACION,
      ID_TIENDA: estacion?.ID_TIENDA,
      PRECIO_VENTA: data.PRECIO_VENTA,
      PRECIO_COMPRA: data.PRECIO_COMPRA,
      MONTO_APERTURA_1: Number(data.MONTO_APERTURA_1),
      MONTO_APERTURA_2: Number(data.MONTO_APERTURA_2),
      FLG_ESTADO: data.FLG_ESTADO,
    });

    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 390,
      params: {
        ID_TURNO: data.ID_TURNO,
        ID_TURNO_TARJETA: data.ID_TURNO_TARJETA,
        ID_ESTACION: estacion?.ID_ESTACION,
        ID_TIENDA: estacion?.ID_TIENDA,
        PRECIO_VENTA: data.PRECIO_VENTA,
        PRECIO_COMPRA: data.PRECIO_COMPRA,
        MONTO_APERTURA_1: Number(data.MONTO_APERTURA_1),
        MONTO_APERTURA_2: Number(data.MONTO_APERTURA_2),
        FLG_ESTADO: data.FLG_ESTADO,
      },
      fnOk: ({dataObject}) => {
        console.log(dataObject);
        let updateSeason = {...estacion, ID_TURNO: dataObject?.ID_TURNO, FLG_ESTADO_TURNO: dataObject?.FLG_ESTADO_TURNO, ID_TURNO_TARJETA: dataObject?.ID_TURNO_TARJETA}
        window.localStorage.setItem("Estacion", JSON.stringify(updateSeason))
        MessageUtil('success', 'Caja aperturada', '');
      },
    });
  };

  const confirmar = () => {
    save();
    setOpenModal(true);
  };

  const continuar = () => {
    push("/pos/caja/caja-pedido");
  };

  const loadTipoCAmbio = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 389,
      params: {},
      fnOk: ({ dataList }) => {
        let tipoCambio = dataList[0];
        setForm({
          ...form,
          PRECIO_VENTA: tipoCambio?.VALOR_VENTA,
          PRECIO_COMPRA: tipoCambio?.VALOR_COMPRA,
        });
      },
    });
    setLoader(false);
  };

  useEffect(() => {
    loadTipoCAmbio();
    // window.sessionStorage.setItem("validarBoton", JSON.stringify(false));
  }, []);

  return (
    <IndexLayout footerBar={<FooterComponent />}>
      <Grid container spacing={1} justifyContent="center">
        <Grid item xs={7}>
          <Box>
            <Box style={{ marginBottom: "40px" }}>
              <h2 style={{ textAlign: "center" }} className="color-principal">
                VAMOS A APERTURAR NUESTRA CAJA
              </h2>
            </Box>
            <Box>
              <Stack
                flexDirection="row"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
              >
                <Grid item xs={4}>
                  <span className="color-principal">MONEDA PRINCIPAL</span>
                </Grid>
                {}
                <Grid item xs={6}>
                  <Controls.InputComponent value="SOLES" disabled={true} />
                </Grid>
              </Stack>
              <Stack
                flexDirection="row"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
              >
                <Grid item xs={4}>
                  <span className="color-principal">MONEDA EXTRAJERA</span>
                </Grid>
                <Grid item xs={6}>
                  <Controls.InputComponent value="DOLARES" disabled={true} />
                </Grid>
              </Stack>
              <Stack
                flexDirection="row"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
              >
                <Grid item xs={4}>
                  <span>PRECIO DE VENTA</span>
                </Grid>
                <Grid item xs={6}>
                  <Controls.InputComponent
                    type="decimal"
                    name="PRECIO_VENTA"
                    value={form.PRECIO_VENTA}
                    onClick={() => {
                      // setOpenKeyboard(true);
                      setNameInputNumeric("PRECIO_VENTA");
                    }}
                  />
                </Grid>
              </Stack>
              <Stack
                flexDirection="row"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
              >
                <Grid item xs={4}>
                  <span>PRECIO DE COMPRA</span>
                </Grid>
                <Grid item xs={6}>
                  <Controls.InputComponent
                    type="decimal"
                    name="PRECIO_COMPRA"
                    value={form.PRECIO_COMPRA}
                    onClick={() => {
                      // setOpenKeyboard(true);
                      setNameInputNumeric("PRECIO_COMPRA");
                    }}
                  />
                </Grid>
              </Stack>
              <Stack
                flexDirection="row"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
              >
                <Grid item xs={4}>
                  <span>INGRESA MONTOS DE INICIO DEL TURNO</span>
                </Grid>
                <Grid item xs={6}>
                  <Grid container spacing={3}>
                    <Grid item xs={6}>
                      <Box
                        className="button-light-blue"
                        sx={{ padding: "3px 10px" }}
                      >
                        Monto Soles
                      </Box>
                      <br />
                      <Controls.InputComponent
                        type="decimal"
                        name="MONTO_APERTURA_1"
                        value={form.MONTO_APERTURA_1}
                        onClick={() => {
                          setOpenKeyboard(true);
                          setNameInputNumeric("MONTO_APERTURA_1");
                        }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <Box
                        className="button-light-blue"
                        sx={{ padding: "3px 10px" }}
                      >
                        Monto Dólares
                      </Box>
                      <br />
                      <Controls.InputComponent
                        type="decimal"
                        name="MONTO_APERTURA_2"
                        value={form.MONTO_APERTURA_2}
                        onClick={() => {
                          setOpenKeyboard(true);
                          setNameInputNumeric("MONTO_APERTURA_2");
                        }}
                      />
                    </Grid>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          </Box>

          <br />

          <Box>
            <Grid container spacing={2} sx={{ pl: 2 }}>
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <React.Fragment>
                  <Stack
                    spacing={8}
                    direction="row"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <Controls.ButtonComponent
                      title="CANCELAR"
                      className="button-secondary"
                      size="small"
                    />
                    <Controls.ButtonComponent
                      title="CONFIRMAR"
                      className="button-principal"
                      size="small"
                      // onClick={() => setOpenModal(true)}
                      onClick={confirmar}
                    />
                  </Stack>
                </React.Fragment>
              </Grid>
            </Grid>
          </Box>
        </Grid>
      </Grid>
      {openKeyboard && (
        <TecladoNumerico
          openModalTecladoNumerico={openKeyboard}
          setOpenModalTecladoNumerico={setOpenKeyboard}
          type={"decimal"}
          formNumeric={form}
          setFormNumeric={setForm}
          nameInputNumeric={nameInputNumeric}
          setNameInputNumeric={setNameInputNumeric}
        />
      )}
      {openModal && (
        <ConfirmOpening
          handleOpen={openModal}
          handleClose={() => setOpenModal(false)}
          continuar={continuar}
          push={push}
        />
      )}
    </IndexLayout>
  );
};

const ConfirmOpening = ({ handleClose, handleOpen, push, continuar }) => {
  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={handleOpen}
        fullWidth={true}
        maxWidth={"sm"}
      >
        <Box
          style={{
            width: "95%",
            height: "20px",
            margin: "10px auto",
            position: "relative",
          }}
        >
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: "absolute",
              right: "-10px",
              top: "-10px",
              color: "#070942",
            }}
          >
            {ICON.CLOSE}
          </IconButton>
        </Box>
        <DialogContent>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <React.Fragment>
              <Box
                style={{
                  textAlign: "center",
                  margin: "auto",
                  marginBottom: "20px",
                  width: "434px",
                }}
              >
                <Typography style={{ fontSize: "24px" }} color="initial">
                  Apertura de caja satisfactoria
                </Typography>
              </Box>
            </React.Fragment>
          </Grid>
          <DialogActions>
            <Stack
              p={1}
              spacing={2}
              width="100%"
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              <Button
                className="button-principal"
                variant="contained"
                // onClick={() => {
                //   handleClose();
                //   push('/pos/caja/caja-pedido');
                // }}
                onClick={continuar}
              >
                CONTINUAR
              </Button>
            </Stack>
          </DialogActions>
        </DialogContent>
      </BootstrapDialog>
    </>
  );
};
