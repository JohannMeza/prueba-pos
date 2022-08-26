import React, { memo, useState, useContext } from "react";
import { useHistory } from "react-router-dom";
import {
  Stack,
  Box,
  Grid,
  Typography,
  Button,
  Container,
  ButtonGroup,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
} from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import { MessageUtil } from "../../../../util/MessageUtil";
import ResumenTurno from "../components/ResumenTurno";
import { Context } from "../../../../framework/layout/ContainerLayout";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../../EnvConstants";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import Controls from "../../../../framework/components/Controls";
import FooterComponent from "../admin/FooterComponent";
import TecladoNumerico from "../components/TecladoNumerico";
import { useEffect } from "react";

export const CierreCajaPage = () => {
  const { setLoader } = useContext(Context);
  const [groupComponent, setGroupComponent] = useState();
  const [tipoPago, setTipoPago] = useState(1);
  const [openModalTeclado, setOpenModalTeclado] = useState(false);
  const [nameInputNumeric, setNameInputNumeric] = useState("");
  const [canalVenta, setCanalVenta] = useState();
  const [data, setData] = useState({
    MONTO_APERTURA_1: "0.000",
    MONTO_APERTURA_2: "0.000",
    MONTO_EFECTIVO_1: "0.000",
    MONTO_EFECTIVO_2: "0.000",
    MONTO_TARJETA_1: "0.000",
    MONTO_TARJETA_2: "0.000",
    MONTO_DEPOSITO_1: "0.000",
    MONTO_DEPOSITO_2: "0.000",
    MONTO_PUNTOS_1: "0.000",
    MONTO_PUNTOS_2: "0.000",
    MONTO_OTROS_1: "0.000",
    MONTO_OTROS_2: "0.000",
    TOTAL_1: "0.000",
    TOTAL_2: "0.000",
  });
  const [montos, setMontos] = useState({
    MONTO_VISA_1: "0.00",
    MONTO_VISA_2: "0.00",
    MONTO_VISA_1_PROPINA: "0.00",
    MONTO_VISA_2_PROPINA: "0.00",
    MONTO_MASTERCARD_1: "0.00",
    MONTO_MASTERCARD_2: "0.00",
    MONTO_MASTERCARD_1_PROPINA: "0.00",
    MONTO_MASTERCARD_2_PROPINA: "0.00",
    MONTO_AMERICAN_EXPRESS_1: "0.00",
    MONTO_AMERICAN_EXPRESS_2: "0.00",
    MONTO_AMERICAN_EXPRESS_1_PROPINA: "0.00",
    MONTO_AMERICAN_EXPRESS_2_PROPINA: "0.00",
    MONTO_DINERS_CLUB_1: "0.00",
    MONTO_DINERS_CLUB_2: "0.00",
    MONTO_DINERS_CLUB_1_PROPINA: "0.00",
    MONTO_DINERS_CLUB_2_PROPINA: "0.00",
  });

  const [depositos, setDepositos] = useState({});

  const styleButtonTeclado = {
    width: "100%",
    height: "50px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    border: "1px solid #ccc",
    "&:active": {
      boxShadow: "5px 5px 15px 0 rgba(0, 0, 0, 0.209)",
      transform: "scale(1.1)",
      zIndex: "10",
    },
  };

  const addTotal = () => {
    let total1 = 0;
    let total2 = 0;
    Object.entries(data).forEach(([key, value]) => {
      if (/1/.test(key)) if (/[^TOTAL_1]/.test(key)) total1 += Number(value);
      if (/2/.test(key)) if (/[^TOTAL_2]/.test(key)) total2 += Number(value);
    });

    console.log("total 1: " + total1);
    console.log("total 2: " + total2);
    return {
      total1,
      total2,
    };
  };

  const handleImputChange = ({ target }) => {
    let { name } = target;
    console.log(target);
    console.log(name);
    setNameInputNumeric(name);
    setOpenModalTeclado(true);
  };

  const handleImputChangeDepositos = (name) => {
    console.log(name);
    // setNameInputNumeric(name);
    // setOpenModalTeclado(true);
  };

  const searchTurno = (ID_TURNO) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 391,
      params: { ID_TURNO },
      fnOk: ({ dataList }) => {
        console.log(dataList);
        setData({
          ...data,
          MONTO_APERTURA_1: dataList[0].MONTO_APERTURA_1,
          MONTO_APERTURA_2: dataList[0].MONTO_APERTURA_2,
          TOTAL_1: dataList[0].MONTO_APERTURA_1,
          TOTAL_2: dataList[0].MONTO_APERTURA_2,
        });
        setLoader(false);
      },
    });
  };

  const guardarTarjetaVentas = () => {
    let totalMonto1 = 0;
    let totalMonto2 = 0;

    Object.entries(montos).forEach(([key, value]) => {
      if (/1/.test(key)) totalMonto1 += Number(value);

      if (/2/.test(key)) totalMonto2 += Number(value);
    });

    console.log("monto 1: " + totalMonto1);
    console.log("monto 2: " + totalMonto2);
    setData({
      ...data,
      MONTO_TARJETA_1: totalMonto1,
      MONTO_TARJETA_2: totalMonto2,
    });
  };

  const nameImput = (name) => {
    return tipoPago === 1 ? name : name + "_PROPINA";
  };

  const listCanalVentas = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 366,
      fnOk: ({dataList}) => { 
        const canalVenta = dataList;
        let depositos = {};
        const newCanalVenta = canalVenta.map(canal => {
          let { label } = canal;
          let nameOne = 'MONTO_' + label.replace(' ', '_').toUpperCase() + '_1';
          let nameTwo = 'MONTO_' + label.replace(' ', '_').toUpperCase() + '_2';
          depositos = {
            ...depositos,
            [nameOne]: '0.000',
            [nameTwo]: '0.000',
          }

          return {
            ...canal,
            MONTO_1: nameOne,
            MONTO_2: nameTwo
          }
        });

        console.log(newCanalVenta);
        setCanalVenta(canalVenta);
        setDepositos(depositos)
      }
    });
  };

  const nameImputDeposito = (name) => {
    return  name ;
  };

  useEffect(() => {
    // addTotal();
  }, [openModalTeclado]);

  useEffect(() => {
    let estacion = JSON.parse(window.sessionStorage.getItem("Estacion"));
    searchTurno(estacion?.ID_TURNO);
    listCanalVentas();
  }, []);

  return (
    <IndexLayout footerBar={<FooterComponent />}>
      <Grid container spacing={2}>
        <ResumenTurno
          groupComponent={groupComponent}
          setGroupComponent={setGroupComponent}
          data={data}
          setData={setData}
        />
        <Grid item xs={6} sx={{ height: "80vh" }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            spacing={1}
            sx={{ padding: "5px 0" }}
          >
            <Button variant="outlined">
              <Stack direction="column" spacing={0}>
                <span>{ICON.PERSON}</span>
                <span>RESUMEN</span>
              </Stack>
            </Button>

            <Button variant="outlined">
              <Stack direction="column" spacing={0}>
                <span>{ICON.PERSON}</span>
                <span>DETALLES</span>
              </Stack>
            </Button>

            <Button variant="outlined">
              <Stack direction="column" spacing={0}>
                <span>{ICON.PRINT}</span>
                <span>DESCARGAR</span>
              </Stack>
            </Button>

            <Button variant="outlined">
              <Stack direction="column" spacing={0}>
                <span>{ICON.DELETE}</span>
                <span>OBSERVACION</span>
              </Stack>
            </Button>
          </Stack>

          <br />
          {/* EFECTIVO APERTURA */}
          {groupComponent === 1 && (
            <Container component="div">
              <Typography
                variant="subtitle1"
                sx={{ textTransform: "uppercase" }}
                component="span"
                onClick={addTotal}
              >
                Efectivo apertura
              </Typography>
            </Container>
          )}
          {/* EFECTIVO VENTAS */}
          {/* {groupComponent === 2 && (
            <Container component="div">
              <Typography
                variant="subtitle1"
                sx={{ textTransform: "uppercase" }}
                component="span"
              >
                Efectivo ventas
              </Typography>
              <Box
                sx={{
                  background: "#EBECFF",
                  height: "60px",
                  padding: "0 15px",
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  borderRadius: "5px",
                  marginBottom: "10px",
                  fontSize: "20px",
                }}
              >
                S/. 0000.00
              </Box>
              <Grid container spacing={3}>
                <Grid item xs={6}>
                  <Grid container>
                    <Grid item xs={6}>
                      ICON
                    </Grid>
                    <Grid item xs={6}>
                      <Controls.InputComponent placeholder="000" />
                    </Grid>
                  </Grid>
                  <Grid container>
                    <Grid item xs={6}>
                      ICON
                    </Grid>
                    <Grid item xs={6}>
                      <Controls.InputComponent placeholder="000" />
                    </Grid>
                  </Grid>
                  <Grid container>
                    <Grid item xs={6}>
                      ICON
                    </Grid>
                    <Grid item xs={6}>
                      <Controls.InputComponent placeholder="000" />
                    </Grid>
                  </Grid>
                  <Grid container>
                    <Grid item xs={6}>
                      ICON
                    </Grid>
                    <Grid item xs={6}>
                      <Controls.InputComponent placeholder="000" />
                    </Grid>
                  </Grid>
                  <Grid container>
                    <Grid item xs={6}>
                      ICON
                    </Grid>
                    <Grid item xs={6}>
                      <Controls.InputComponent placeholder="000" />
                    </Grid>
                  </Grid>
                  <Grid container>
                    <Grid item xs={6}>
                      ICON
                    </Grid>
                    <Grid item xs={6}>
                      <Controls.InputComponent placeholder="000" />
                    </Grid>
                  </Grid>
                  <br />
                  <Grid container>
                    <Stack
                      spacing={2}
                      direction="row"
                      justifyContent="center"
                      alignItems="center"
                    >
                      <Button variant="outlined" className="button-danger">
                        <Stack direction="column" spacing={0}>
                          <span>{ICON.CLOSE}</span>
                          <span>Descartar</span>
                        </Stack>
                      </Button>

                      <Button variant="outlined" className="button-principal">
                        <Stack direction="column" spacing={0}>
                          <span>{ICON.CHECK}</span>
                          <span>Guardar</span>
                        </Stack>
                      </Button>
                    </Stack>
                  </Grid>
                </Grid>
                <Grid item xs={6}>
                  <Grid container>
                    <Grid item xs={6}>
                      ICON
                    </Grid>
                    <Grid item xs={6}>
                      <Controls.InputComponent placeholder="000" />
                    </Grid>
                  </Grid>
                  <Grid container>
                    <Grid item xs={6}>
                      ICON
                    </Grid>
                    <Grid item xs={6}>
                      <Controls.InputComponent placeholder="000" />
                    </Grid>
                  </Grid>
                  <Grid container>
                    <Grid item xs={6}>
                      ICON
                    </Grid>
                    <Grid item xs={6}>
                      <Controls.InputComponent placeholder="000" />
                    </Grid>
                  </Grid>
                  <Grid container>
                    <Grid item xs={6}>
                      ICON
                    </Grid>
                    <Grid item xs={6}>
                      <Controls.InputComponent placeholder="000" />
                    </Grid>
                  </Grid>
                  <Grid container>
                    <Grid item xs={6}>
                      ICON
                    </Grid>
                    <Grid item xs={6}>
                      <Controls.InputComponent placeholder="000" />
                    </Grid>
                  </Grid>
                  <br />
                  <Grid container>
                    <Grid item xs={3} sx={styleButtonTeclado}>
                      1
                    </Grid>
                    <Grid item xs={3} sx={styleButtonTeclado}>
                      2
                    </Grid>
                    <Grid item xs={3} sx={styleButtonTeclado}>
                      3
                    </Grid>
                    <Grid item xs={3} sx={styleButtonTeclado}>
                      4
                    </Grid>
                    <Grid item xs={3} sx={styleButtonTeclado}>
                      5
                    </Grid>
                    <Grid item xs={3} sx={styleButtonTeclado}>
                      6
                    </Grid>
                    <Grid item xs={3} sx={styleButtonTeclado}>
                      7
                    </Grid>
                    <Grid item xs={3} sx={styleButtonTeclado}>
                      8
                    </Grid>
                    <Grid item xs={3} sx={styleButtonTeclado}>
                      9
                    </Grid>
                    <Grid item xs={3} sx={styleButtonTeclado}>
                      0
                    </Grid>
                    <Grid item xs={6} sx={styleButtonTeclado}>
                      {ICON.BACKSPACE}
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Container>
          )} */}
          {/* TARJETA VENTAS */}
          {groupComponent === 3 && (
            <Container component="div">
              <Typography
                variant="subtitle1"
                sx={{ textTransform: "uppercase" }}
                component="span"
              >
                Tarjeta ventas
              </Typography>
              <ButtonGroup
                variant="contained"
                aria-label="outlined primary button group"
                sx={{
                  width: "100%",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "row",
                }}
              >
                <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                  <Controls.ButtonComponent
                    title="CONSUMO"
                    className={
                      tipoPago === 1 ? "button-secondary" : "button-light-blue"
                    }
                    size={"medium"}
                    sx={{ width: "100%" }}
                    onClick={() => setTipoPago(1)}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                  <Controls.ButtonComponent
                    title="PROPINA"
                    className={
                      tipoPago === 2 ? "button-secondary" : "button-light-blue"
                    }
                    size={"medium"}
                    sx={{ width: "100%" }}
                    onClick={() => setTipoPago(2)}
                  />
                </Grid>
              </ButtonGroup>
              <br />
              <TableContainer sx={{ padding: "0 15px" }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell></TableCell>
                      <TableCell className="css-bg-celeste">SOLES</TableCell>
                      <TableCell className="css-bg-celeste">DÓLARES</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell sx={{ padding: "5px" }}>
                        <Paper sx={{ textAlign: "center", padding: "8px" }}>
                          VISA
                        </Paper>
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent
                          name={nameImput("MONTO_VISA_1")}
                          onClick={handleImputChange}
                          value={
                            tipoPago === 1
                              ? montos.MONTO_VISA_1
                              : montos.MONTO_VISA_1_PROPINA
                          }
                        />
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent
                          name={nameImput("MONTO_VISA_2")}
                          onClick={handleImputChange}
                          value={
                            tipoPago === 1
                              ? montos.MONTO_VISA_2
                              : montos.MONTO_VISA_2_PROPINA
                          }
                        />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell sx={{ padding: "5px" }}>
                        <Paper sx={{ textAlign: "center", padding: "8px" }}>
                          MASTERCARD
                        </Paper>
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent
                          name={nameImput("MONTO_MASTERCARD_1")}
                          onClick={handleImputChange}
                          value={
                            tipoPago === 1
                              ? montos.MONTO_MASTERCARD_1
                              : montos.MONTO_MASTERCARD_1_PROPINA
                          }
                        />
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent
                          name={nameImput("MONTO_MASTERCARD_2")}
                          onClick={handleImputChange}
                          value={
                            tipoPago === 1
                              ? montos.MONTO_MASTERCARD_2
                              : montos.MONTO_MASTERCARD_2_PROPINA
                          }
                        />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell sx={{ padding: "5px" }}>
                        <Paper sx={{ textAlign: "center", padding: "8px" }}>
                          AMERICAN EXPRESS
                        </Paper>
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent
                          name={nameImput("MONTO_AMERICAN_EXPRESS_1")}
                          onClick={handleImputChange}
                          value={
                            tipoPago === 1
                              ? montos.MONTO_AMERICAN_EXPRESS_1
                              : montos.MONTO_AMERICAN_EXPRESS_1_PROPINA
                          }
                        />
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent
                          name={nameImput("MONTO_AMERICAN_EXPRESS_2")}
                          onClick={handleImputChange}
                          value={
                            tipoPago === 1
                              ? montos.MONTO_AMERICAN_EXPRESS_2
                              : montos.MONTO_AMERICAN_EXPRESS_2_PROPINA
                          }
                        />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell sx={{ padding: "5px" }}>
                        <Paper sx={{ textAlign: "center", padding: "8px" }}>
                          DINERS CLUB
                        </Paper>
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent
                          name={nameImput("MONTO_DINERS_CLUB_1")}
                          onClick={handleImputChange}
                          value={
                            tipoPago === 1
                              ? montos.MONTO_DINERS_CLUB_1
                              : montos.MONTO_DINERS_CLUB_1_PROPINA
                          }
                        />
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent
                          name={nameImput("MONTO_DINERS_CLUB_2")}
                          onClick={handleImputChange}
                          value={
                            tipoPago === 1
                              ? montos.MONTO_DINERS_CLUB_2
                              : montos.MONTO_DINERS_CLUB_2_PROPINA
                          }
                        />
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
              <br />
              <Stack
                spacing={2}
                direction="row"
                justifyContent="center"
                alignItems="center"
              >
                <Button variant="outlined" className="button-danger">
                  <Stack direction="column" spacing={0}>
                    <span>{ICON.CLOSE}</span>
                    <span>Descartar</span>
                  </Stack>
                </Button>

                <Button
                  variant="outlined"
                  className="button-principal"
                  onClick={guardarTarjetaVentas}
                >
                  <Stack direction="column" spacing={0}>
                    <span>{ICON.CHECK}</span>
                    <span>Guardar</span>
                  </Stack>
                </Button>
              </Stack>
            </Container>
          )}
          {/* DEPOSITOS */}
          {groupComponent === 4 && (
            <Container component="div">
              <Typography
                variant="subtitle1"
                sx={{ textTransform: "uppercase" }}
                component="span"
              >
                Depositos
              </Typography>
              <ButtonGroup
                variant="contained"
                aria-label="outlined primary button group"
                sx={{
                  width: "100%",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "row",
                }}
              >
                <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                  <Controls.ButtonComponent
                    title="DEPOSITO 1"
                    className={
                      tipoPago === 1 ? "button-secondary" : "button-light-blue"
                    }
                    size={"medium"}
                    sx={{ width: "100%" }}
                    onClick={() => setTipoPago(1)}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                  <Controls.ButtonComponent
                    title="DEPOSITO 2"
                    className={
                      tipoPago === 2 ? "button-secondary" : "button-light-blue"
                    }
                    size={"medium"}
                    sx={{ width: "100%" }}
                    onClick={() => setTipoPago(2)}
                  />
                </Grid>
              </ButtonGroup>
              <br />
              <TableContainer sx={{ padding: "0 15px" }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell></TableCell>
                      <TableCell className="css-bg-celeste">SOLES</TableCell>
                      <TableCell className="css-bg-celeste">DÓLARES</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {canalVenta.length > 0 && canalVenta.map((row, i) => (
                    <TableRow key={row.value}>
                      <TableCell sx={{ padding: "5px" }}>
                        <Paper sx={{ textAlign: "center", padding: "8px" }}>
                          {row.label.toUpperCase()}
                        </Paper>
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent name={row.MONTO_1} onClick={() => handleImputChangeDepositos(row.MONTO_1)} />
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent name={row.MONTO_2} onClick={handleImputChange} />
                      </TableCell>
                    </TableRow>))}
                    {/* <TableRow>
                      <TableCell sx={{ padding: "5px" }}>
                        <Paper sx={{ textAlign: "center", padding: "8px" }}>
                          CANAL 1
                        </Paper>
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent />
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell sx={{ padding: "5px" }}>
                        <Paper sx={{ textAlign: "center", padding: "8px" }}>
                          CANAL 2
                        </Paper>
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent />
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell sx={{ padding: "5px" }}>
                        <Paper sx={{ textAlign: "center", padding: "8px" }}>
                          CANAL 3
                        </Paper>
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent />
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell sx={{ padding: "5px" }}>
                        <Paper sx={{ textAlign: "center", padding: "8px" }}>
                          CANAL 4
                        </Paper>
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent />
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent />
                      </TableCell>
                    </TableRow> */}
                  </TableBody>
                </Table>
              </TableContainer>
              <br />
              <Stack
                spacing={2}
                direction="row"
                justifyContent="center"
                alignItems="center"
              >
                <Button variant="outlined" className="button-danger">
                  <Stack direction="column" spacing={0}>
                    <span>{ICON.CLOSE}</span>
                    <span>Descartar</span>
                  </Stack>
                </Button>

                <Button variant="outlined" className="button-principal">
                  <Stack direction="column" spacing={0}>
                    <span>{ICON.CHECK}</span>
                    <span>Guardar</span>
                  </Stack>
                </Button>
              </Stack>
            </Container>
          )}
          {/* PUNTOS VIDA */}
          {groupComponent === 5 && (
            <Container component="div">
              <Typography
                variant="subtitle1"
                sx={{ textTransform: "uppercase" }}
                component="span"
              >
                Puntos de vida
              </Typography>
            </Container>
          )}
          {/* OTROS */}
          {groupComponent === 6 && (
            <Container component="div">
              <Typography
                variant="subtitle1"
                sx={{ textTransform: "uppercase" }}
                component="span"
              >
                OTROS
              </Typography>
            </Container>
          )}
          {groupComponent === 7 && (
            <Container component="div">
              <Typography
                variant="subtitle1"
                sx={{ textTransform: "uppercase" }}
                component="span"
              >
                MONTO FINAL
              </Typography>
            </Container>
          )}
        </Grid>
      </Grid>
      {openModalTeclado && (
        <TecladoNumerico
          openModalTecladoNumerico={openModalTeclado}
          setOpenModalTecladoNumerico={setOpenModalTeclado}
          type={"decimal"}
          formNumeric={montos}
          setFormNumeric={setMontos}
          nameInputNumeric={nameInputNumeric}
          setNameInputNumeric={setNameInputNumeric}
        />
      )}
    </IndexLayout>
  );
};
