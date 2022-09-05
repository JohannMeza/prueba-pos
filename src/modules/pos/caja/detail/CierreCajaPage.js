import React, { memo, useState, useContext, useRef } from "react";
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
import ResumenTurno from "../components/ResumenTurno";
import { Context } from "../../../../framework/layout/ContainerLayout";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../../EnvConstants";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import Controls from "../../../../framework/components/Controls";
import FooterComponent from "../admin/FooterComponent";
import TecladoNumerico from "../components/TecladoNumerico";
import { useEffect } from "react";
import { useFormTeclado } from "../../../../hooks/useFormTeclado";
import TecladoAlfanumerico from "../../components/TecladoAlfanumerico";
import { DownloadUtil } from '../../../../util/DownloadUtil';

export const CierreCajaPage = () => {
  const { setLoader } = useContext(Context);
  const [modalObservaciones, setModalObservaciones] = useState(false);
  const [groupComponent, setGroupComponent] = useState();
  const [tipoPago, setTipoPago] = useState(1);
  const [openModalTeclado, setOpenModalTeclado] = useState(false);
  const [nameInputNumeric, setNameInputNumeric] = useState("");
  const [canalVenta, setCanalVenta] = useState([]);
  const [tarjetaCredito, setTarjetaCredito] = useState([]);
  const [observacion, setObservacion] = useState({OBSERVACION: ''});
  const [form, setForm] = useState(null);
  const [tipo, setTipo] = useState(0);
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
  const [depositos, setDepositos] = useState({});
  const [montoTarjeta, setMontoTarjeta] = useState({});
  const [otros, setOtros] = useState([
    {value: 1, label: 'Otros 1', MONTO_1: '0.00', MONTO_2: '0.00'},
    {value: 2, label: 'Otros 2', MONTO_1: '0.00', MONTO_2: '0.00'},
    {value: 3, label: 'Otros 3', MONTO_1: '0.00', MONTO_2: '0.00'},
    {value: 4, label: 'Otros 4', MONTO_1: '0.00', MONTO_2: '0.00'}
  ]);
  const [total, setTotal] = useState({
    TOTAL_1: "0.00",
    TOTAL_2: "0.00",
  });
  const [tipoDetalle, setTipoDetalle] = useState(1);

  const addTotal = () => {
    let total1 = 0;
    let total2 = 0;
    Object.entries(data).forEach(([key, value]) => {
      if (/1/.test(key)) if (/[^TOTAL_1]/.test(key)) total1 += Number(value);
      if (/2/.test(key)) if (/[^TOTAL_2]/.test(key)) total2 += Number(value);
    });

    setTotal({
      TOTAL_1: total1.toFixed(2),
      TOTAL_2: total2.toFixed(2),
    });
  };

  const handleImputChange = ({ target }) => {
    let { name } = target;
    console.log(name);
    setNameInputNumeric(name);
    setOpenModalTeclado(true);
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
          // TOTAL_1: dataList[0].MONTO_APERTURA_1,
          // TOTAL_2: dataList[0].MONTO_APERTURA_2,
        });
        setLoader(false);
      },
    });
  };

  const guardarTarjetaVentas = async (name) => {
    let totalMonto1 = 0;
    let totalMonto2 = 0;

    function iteracion(tipoPago){
      Object.entries(tipoPago).forEach(([key, value]) => {
        if (/1/.test(key)) totalMonto1 += Number(value);
  
        if (/2/.test(key)) totalMonto2 += Number(value);
      });
    }

    switch (name) {
      case 'TARJETA_VENTA':
        iteracion(montoTarjeta);
        setData({
          ...data,
          MONTO_TARJETA_1: totalMonto1.toFixed(2),
          MONTO_TARJETA_2: totalMonto2.toFixed(2),
        });
        break;
      case 'DEPOSITO':
        iteracion(depositos);
        setData({
          ...data,
          MONTO_DEPOSITO_1: totalMonto1.toFixed(2),
          MONTO_DEPOSITO_2: totalMonto2.toFixed(2),
        });
        break;
    }
  };

  const nameImput = (name) => {
    return tipoPago === 1 ? name : name + "_PROPINA";
  };

  const listCanalVentas = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 366,
      fnOk: ({ dataList }) => {
        const canalVenta = dataList;
        let depositos = {};
        const newCanalVenta = canalVenta.map((canal) => {
          let { label } = canal;
          let nameOne = "MONTO_" + label.replace(" ", "_").toUpperCase() + "_1";
          let nameTwo = "MONTO_" + label.replace(" ", "_").toUpperCase() + "_2";
          depositos = {
            ...depositos,
            [nameOne]: "0.000",
            [nameTwo]: "0.000",
          };

          return {
            ...canal,
            MONTO_1: nameOne,
            MONTO_2: nameTwo,
          };
        });

        console.log(newCanalVenta);
        setCanalVenta(newCanalVenta);
        setDepositos(depositos);
      },
    });
  };

  const listTarjetaCredito = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 396,
      fnOk: ({ dataList }) => {
        const tarjeta = dataList;
        let montoTarjetas = {};
        const newTarjeta = tarjeta.map((canal) => {
          let { label } = canal;
          let nameOne = "MONTO_" + label.replace(" ", "_").toUpperCase() + "_1";
          let nameTwo = "MONTO_" + label.replace(" ", "_").toUpperCase() + "_2";
          let nameOnePropina = "MONTO_" + label.replace(" ", "_").toUpperCase() + "_1_PROPINA";
          let nameTwoPropina = "MONTO_" + label.replace(" ", "_").toUpperCase() + "_2_PROPINA";
          montoTarjetas = {
            ...montoTarjetas,
            [nameOne]: "0.000",
            [nameTwo]: "0.000",
            [nameOnePropina]: "0.000",
            [nameTwoPropina]: "0.000",
          };

          return {
            ...canal,
            MONTO_1: nameOne,
            MONTO_2: nameTwo,
            MONTO_1_PROPINA: nameOnePropina,
            MONTO_2_PROPINA: nameTwoPropina,
          };
        });

        console.log(newTarjeta);
        setTarjetaCredito(newTarjeta);
        setMontoTarjeta(montoTarjetas);
      },
    });
  };

  const tipoPagoSelecion = (type) => {
    return type === 3 ? montoTarjeta : depositos;
  };

  const setTipoPagoSelecion = (type) => {
    return type === 3 ? setMontoTarjeta : setDepositos;
  };

  const searchReportCaja = () => {
    setLoader(true);
    let {ID_TURNO} = JSON.parse(window.localStorage.getItem("Estacion"));

    DownloadUtil.donwloadPost(
      EnvConstants.GET_FW_URL_REPORT() + 'Caja', 
      {queryId: 395, params: {ID_TURNO}},
      `REPORTE_CAJA.pdf`
    ).then( resp => {
      setLoader(false)});
  };

  useEffect(() => {
    addTotal();
  }, [data]);

  useEffect(() => {
    let estacion = JSON.parse(window.localStorage.getItem("Estacion"));
    console.log(estacion);
    searchTurno(estacion?.ID_TURNO);
    listCanalVentas();
    listTarjetaCredito();
  }, []);

  return (
    <IndexLayout footerBar={<FooterComponent />}>
      <Grid container spacing={2}>
        <ResumenTurno
          groupComponent={groupComponent}
          setGroupComponent={setGroupComponent}
          data={data}
          setData={setData}
          montos={montoTarjeta}
          depositos={depositos}
          setForm={setForm}
          setTipo={setTipo}
          total={total}
          observacion={observacion}
          tarjetaCredito={tarjetaCredito}
          searchReportCaja={searchReportCaja}
        />
        <Grid item xs={6} sx={{ height: "80vh" }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            spacing={1}
            sx={{ padding: "5px 0" }}
          >
            <Button 
              variant="outlined"
              onClick={() => {setGroupComponent(8); searchReportCaja();}}
              className={groupComponent === 8 ? "button-blue" : ""}
            >
              <Stack direction="column" spacing={0}>
                <span>{ICON.PERSON}</span>
                <span>RESUMEN</span>
              </Stack>
            </Button>

            <Button 
              variant="outlined" 
              onClick={() => setGroupComponent(9)}
              className={groupComponent === 9 ? "button-blue" : ""}
            >
              <Stack direction="column" spacing={0}>
                <span>{ICON.PERSON}</span>
                <span>DETALLES</span>
              </Stack>
            </Button>

            <Button 
              variant="outlined"
              onClick={() => setGroupComponent(10)}
              className={groupComponent === 10 ? "button-blue" : ""}
            >
              <Stack direction="column" spacing={0}>
                <span>{ICON.PRINT}</span>
                <span>DESCARGAR</span>
              </Stack>
            </Button>

            <Button 
              variant="outlined"
              onClick={() => {setGroupComponent(11); setModalObservaciones(true);}}
              className={groupComponent === 11 ? "button-blue" : ""}
            >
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
                    {tarjetaCredito.length > 0 &&
                      tarjetaCredito.map((row, i) => (
                        <TableRow key={row.value}>
                          <TableCell sx={{ padding: "5px" }}>
                            <Paper sx={{ textAlign: "center", padding: "8px" }}>
                              {row.label.toUpperCase()}
                            </Paper>
                          </TableCell>
                          <TableCell sx={{ padding: "8px" }}>
                            <Controls.InputComponent
                              name={tipoPago === 1 ? row.MONTO_1 : row.MONTO_1_PROPINA}
                              onClick={handleImputChange}
                              value={tipoPago === 1 ? montoTarjeta?.[row.MONTO_1] : montoTarjeta?.[row.MONTO_1_PROPINA]}
                            />
                          </TableCell>
                          <TableCell sx={{ padding: "8px" }}>
                            <Controls.InputComponent
                              name={tipoPago === 1 ? row.MONTO_2 : row.MONTO_2_PROPINA}
                              onClick={handleImputChange}
                              value={tipoPago === 1 ? montoTarjeta?.[row.MONTO_2] : montoTarjeta?.[row.MONTO_2_PROPINA]}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                  {/* <TableBody>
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
                  </TableBody> */}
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
                  onClick={() => guardarTarjetaVentas('TARJETA_VENTA')}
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
                    {canalVenta.length > 0 &&
                      canalVenta.map((row, i) => (
                        <TableRow key={row.value}>
                          <TableCell sx={{ padding: "5px" }}>
                            <Paper sx={{ textAlign: "center", padding: "8px" }}>
                              {row.label.toUpperCase()}
                            </Paper>
                          </TableCell>
                          <TableCell sx={{ padding: "8px" }}>
                            <Controls.InputComponent
                              name={row.MONTO_1}
                              onClick={handleImputChange}
                              value={depositos?.[row.MONTO_1]}
                            />
                          </TableCell>
                          <TableCell sx={{ padding: "8px" }}>
                            <Controls.InputComponent
                              name={row.MONTO_2}
                              onClick={handleImputChange}
                              value={depositos?.[row.MONTO_2]}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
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
                  onClick={() => guardarTarjetaVentas('DEPOSITO')}
                >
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
              Otros
            </Typography>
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
                  {otros.length > 0 &&
                    otros.map((row, i) => (
                      <TableRow key={row.value}>
                        <TableCell sx={{ padding: "5px" }}>
                          <Paper sx={{ textAlign: "center", padding: "8px" }}>
                            {row.label.toUpperCase()}
                          </Paper>
                        </TableCell>
                        <TableCell sx={{ padding: "8px" }}>
                          <Controls.InputComponent
                            name={row.MONTO_1}
                            onClick={handleImputChange}
                            value={depositos?.[row.MONTO_1]}
                          />
                        </TableCell>
                        <TableCell sx={{ padding: "8px" }}>
                          <Controls.InputComponent
                            name={row.MONTO_2}
                            onClick={handleImputChange}
                            value={depositos?.[row.MONTO_2]}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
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
                // onClick={() => guardarTarjetaVentas('DEPOSITO')}
              >
                <Stack direction="column" spacing={0}>
                  <span>{ICON.CHECK}</span>
                  <span>Guardar</span>
                </Stack>
              </Button>
            </Stack>
          </Container>
          )}
          {/* DETALLES */}
          {groupComponent === 9 && (
            <Container component="div">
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
                  title="TIPO DE VENTAS"
                  className={
                    tipoDetalle === 1 ? "button-secondary" : "button-light-blue"
                  }
                  size={"medium"}
                  sx={{ width: "100%" }}
                  onClick={() => setTipoDetalle(1)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                <Controls.ButtonComponent
                  title="VENTA PRODUCTOS"
                  className={
                    tipoDetalle === 2 ? "button-secondary" : "button-light-blue"
                  }
                  size={"medium"}
                  sx={{ width: "100%" }}
                  onClick={() => setTipoDetalle(2)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                <Controls.ButtonComponent
                  title="OTROS"
                  className={
                    tipoDetalle === 3 ? "button-secondary" : "button-light-blue"
                  }
                  size={"medium"}
                  sx={{ width: "100%" }}
                  onClick={() => setTipoDetalle(3)}
                />
              </Grid>
            </ButtonGroup>
            <br />
            <TableContainer sx={{ padding: "0 15px" }}>
              {tipoDetalle === 1 && (
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell></TableCell>
                    <TableCell className="css-bg-celeste">SOLES</TableCell>
                    <TableCell className="css-bg-celeste">DÓLARES</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {canalVenta.length > 0 &&
                    canalVenta.map((row, i) => (
                      <TableRow key={row.value}>
                        <TableCell sx={{ padding: "5px" }}>
                          <Paper sx={{ textAlign: "center", padding: "8px" }}>
                            {row.label.toUpperCase()}
                          </Paper>
                        </TableCell>
                        <TableCell sx={{ padding: "8px" }}>
                          <Controls.InputComponent
                            name={row.MONTO_1}
                            value={depositos?.[row.MONTO_1]}
                          />
                        </TableCell>
                        <TableCell sx={{ padding: "8px" }}>
                          <Controls.InputComponent
                            name={row.MONTO_2}
                            value={depositos?.[row.MONTO_2]}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>)}
            </TableContainer>
          </Container>
          )}
        </Grid>
      </Grid>
      {openModalTeclado && (
        <TecladoNumerico
          openModalTecladoNumerico={openModalTeclado}
          setOpenModalTecladoNumerico={setOpenModalTeclado}
          type={"decimal"}
          formNumeric={tipoPagoSelecion(tipo)}
          setFormNumeric={setTipoPagoSelecion(tipo)}
          nameInputNumeric={nameInputNumeric}
          setNameInputNumeric={setNameInputNumeric}
        />
      )}
      {modalObservaciones && 
        <ModalObservacion 
          openModal={modalObservaciones}
          setOpenModal={setModalObservaciones} 
          data={observacion}
          setData={setObservacion}
        />
      }
    </IndexLayout>
  );
};

const ModalObservacion = ({
  openModal,
  setOpenModal,
  data,
  setData,
  handleInputFormChange,
}) => {
  const {
    nameInputFocus,
    setNameInputFocus,
    handleInputTeclado,
    dataForm,
    setDataForm,
  } = useFormTeclado(data, true, {
    name: "[data-products]",
    table: useRef(null),
  });

  const textarea = {
    background: "#EBECFF",
    border: "none",
    outline: "none",
    width: "100%",
    padding: "15px",
    fontSize: "18px",
    fontFamily: "'Roboto', 'Helvetica', 'Arial' sans-serif",
  }

  const guardarObservacion = () => {
    setData(dataForm)
    setOpenModal(false)
  };

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xl"
    >
      <Grid container>
        <Grid item xs={12}>
          <h2 style={{ textAlign: "center" }}>OBSERVACIÓN DE LA ORDEN</h2>
          <textarea 
            placeholder="Ingresa aquí alguna observación para la Orden"
            name="OBSERVACION"
            value={dataForm.OBSERVACION}
            onChange={handleInputFormChange}
            onClick={() => handleInputTeclado("OBSERVACION")}
            style={textarea}
          />
        </Grid>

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
              onClick={guardarObservacion}
            />
          </Stack>
        </Grid>
      </Grid>

      <br />

      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={dataForm}
          setForm={setDataForm}
        />
      )}
    </Controls.ModalComponent>
  );
};
