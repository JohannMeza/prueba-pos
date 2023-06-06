import React, { memo, useState, useContext, useRef } from "react";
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
import { useHistory } from "react-router";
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
import { UserUtil } from "../../../../util/UserUtil";

export const CierreCajaPage = () => {
  const { setLoader } = useContext(Context);
  const [modalObservaciones, setModalObservaciones] = useState(false);
  const [groupComponent, setGroupComponent] = useState();
  const [tipoPago, setTipoPago] = useState(1);
  const [openModalTeclado, setOpenModalTeclado] = useState(false);
  const [nameInputNumeric, setNameInputNumeric] = useState("");
  const [canalVenta, setCanalVenta] = useState([]);
  const [despositosC, setDepositosC] = useState([]);
  const [otros, setOtros] = useState([]);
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
  const [montoTarjeta, setMontoTarjeta] = useState({});
  const [depositos, setDepositos] = useState({});
  const [montoOtros, setMontoOtros] = useState({});
  const [total, setTotal] = useState({
    TOTAL_1: "0.00",
    TOTAL_2: "0.00",
  });
  const [tipoDetalle, setTipoDetalle] = useState(1);
  const estacion = JSON.parse(localStorage.getItem("Estacion") || '{}')
  const {push, goBack} = useHistory()
  const toggleDrawer = () => goBack();

  const headerBar = 
  <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
      <Box sx={{ width: '58px', height: '40px', borderRadius: '10px', textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "white", color: '#00011F'}} onClick={toggleDrawer}>  { ICON.BACK } </Box> 
      <Box sx={{ textTransform: "uppercase" }}>CIERRE DE CAJA</Box>
  </Stack>;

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
      case 'OTRO':
        iteracion(montoOtros);
        setData({
          ...data,
          MONTO_OTROS_1: totalMonto1.toFixed(2),
          MONTO_OTROS_2: totalMonto2.toFixed(2),
        });
        break;
    }
  };

  const nameImput = (name) => {
    return tipoPago === 1 ? name : name + "_PROPINA";
  };

  // const listCanalVentas = () => {
  //   LoadUtil.loadByQueryId({
  //     url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
  //     queryId: 366,
  //     fnOk: ({ dataList }) => {
  //       const canalVenta = dataList;
  //       let depositos = {};
  //       const newCanalVenta = canalVenta.map((canal) => {
  //         let { label } = canal;
  //         let nameOne = "MONTO_" + label.replace(" ", "_").toUpperCase() + "_1";
  //         let nameTwo = "MONTO_" + label.replace(" ", "_").toUpperCase() + "_2";
  //         depositos = {
  //           ...depositos,
  //           [nameOne]: "0.000",
  //           [nameTwo]: "0.000",
  //         };

  //         return {
  //           ...canal,
  //           MONTO_1: nameOne,
  //           MONTO_2: nameTwo,
  //         };
  //       });

  //       console.log(newCanalVenta);
  //       setCanalVenta(newCanalVenta);
  //       setDepositos(depositos);
  //     },
  //   });
  // };

  const listDepositos = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 415,
      fnOk: ({ dataList }) => {
        const depositos = dataList;
        let depositosObj = {};
        const newDepositos = depositos.map((canal) => {
          let { label } = canal;
          let nameOne = "MONTO_" + label.replace(" ", "_").toUpperCase() + "_1";
          let nameTwo = "MONTO_" + label.replace(" ", "_").toUpperCase() + "_2";
          depositosObj = {
            ...depositosObj,
            [nameOne]: "0.000",
            [nameTwo]: "0.000",
          };

          return {
            ...canal,
            MONTO_1: nameOne,
            MONTO_2: nameTwo,
          };
        });

        console.log(newDepositos);
        setDepositosC(newDepositos);
        setDepositos(depositosObj);
      },
    });
  };

  const listOtros = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 416,
      fnOk: ({ dataList }) => {
        const otros = dataList;
        let otrosObj = {};
        const newOtros = otros.map((otro) => {
          let { label } = otro;
          let nameOne = "MONTO_" + label.replace(" ", "_").toUpperCase() + "_1";
          let nameTwo = "MONTO_" + label.replace(" ", "_").toUpperCase() + "_2";
          otrosObj = {
            ...otrosObj,
            [nameOne]: "0.000",
            [nameTwo]: "0.000",
          };

          return {
            ...otro,
            MONTO_1: nameOne,
            MONTO_2: nameTwo,
          };
        });

        console.log(newOtros);
        setOtros(newOtros);
        setMontoOtros(otrosObj);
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

        setTarjetaCredito(newTarjeta);
        setMontoTarjeta(montoTarjetas);
      },
    });
  };

  const tipoPagoSelecion = (type) => {
    if (type === 3) return montoTarjeta;
    if (type === 4) return depositos;
    if (type === 5) return montoOtros;
    // return type === 3 ? montoTarjeta : depositos;
  };

  const setTipoPagoSelecion = (type) => {
    if (type === 3) return setMontoTarjeta;
    if (type === 4) return setDepositos;
    if (type === 5) return setMontoOtros;
    // return type === 3 ? setMontoTarjeta : setDepositos;
  };

  const handleInputSaveObs = (obs) => setData(data => ({...data, OBSERVACION: obs}))

  const searchReportCaja = () => {
    setLoader(true);
    let {ID_TURNO} = JSON.parse(window.localStorage.getItem("Estacion"));
    console.log(ID_TURNO);

    DownloadUtil.donwloadPost(
      EnvConstants.GET_FW_URL_REPORT() + 'Caja', 
      {queryId: 395, params: {
        ID_TURNO: estacion?.ID_TURNO, 
        ID_TIENDA: estacion?.D_TIENDA, 
        ID_ESTACION: estacion?.ID_ESTACION, 
        id_user: UserUtil.getUserId()},
      },
      `REPORTE_CAJA.pdf`
    ).then( resp => {
      setLoader(false)});
  };

  useEffect(() => {
    addTotal();
  }, [data]);

  useEffect(() => {
    let estacion = JSON.parse(window.localStorage.getItem("Estacion"));
    searchTurno(estacion?.ID_TURNO);
    listDepositos();
    listOtros();
    listTarjetaCredito();
  }, []);

  return (
    <IndexLayout footerBar={<FooterComponent />} headerBar={headerBar}>
      <Grid container spacing={2}>
        <ResumenTurno
          groupComponent={groupComponent}
          setGroupComponent={setGroupComponent}
          data={data}
          setData={setData}
          montos={montoTarjeta}
          depositos={depositos}
          montoOtros={montoOtros}
          setForm={setForm}
          setTipo={setTipo}
          total={total}
          observacion={observacion}
          tarjetaCredito={tarjetaCredito}
          despositosC={despositosC}
          otros={otros}
          searchReportCaja={searchReportCaja}
        />
        <Grid item xs={6} sx={{ height: "80vh" }}>
          <Stack
            direction="row"
            // justifyContent="space-between"
            justifyContent="flex-start"
            spacing={1}
            sx={{ padding: "5px 0" }}
          >
            <Button 
              variant="outlined"
              onClick={() => {setGroupComponent(8); searchReportCaja();}}
              className={groupComponent === 8 ? "button-blue" : ""}
            >
              <Stack direction="column" spacing={0}>
                <span>{ICON.PRINT}</span>
                <span>RESUMEN</span>
              </Stack>
            </Button>
          </Stack>
          <br />
          <Grid container>
            <Grid item xs={12}>
              <Typography
                variant="body1"
                component="p"
                className="css-bg-celeste"
                onClick={() => {setGroupComponent(11); setModalObservaciones(true)}}
                sx={{
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                {observacion.OBSERVACION || "Sin Observaciones"}
              </Typography>
            </Grid>
          </Grid>
          <br />
          {/* TARJETA VENTAS */}
          {groupComponent === 3 && (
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
              <TableContainer sx={{ padding: "0 15px" }} style={{ maxHeight: 400, overflowY: tarjetaCredito.length > 5 ? 'scroll' : 'hidden'}}>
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

              <TableContainer sx={{ padding: "0 15px" }} style={{ maxHeight: 400, overflowY: despositosC.length > 5 ? 'scroll' : 'hidden'}}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell></TableCell>
                      <TableCell className="css-bg-celeste">SOLES</TableCell>
                      <TableCell className="css-bg-celeste">DÓLARES</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {despositosC.length > 0 &&
                      despositosC.map((row, i) => (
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
              {/* <Typography
                variant="subtitle1"
                sx={{ textTransform: "uppercase" }}
                component="span"
              >
                Puntos de vida
              </Typography> */}
            </Container>
          )}
          {/* OTROS */}
          {groupComponent === 6 && (
            <Container component="div">
            <TableContainer sx={{ padding: "0 15px" }} style={{ maxHeight: 400, overflowY: otros.length > 5 ? 'scroll' : 'hidden'}}>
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
                            value={montoOtros?.[row.MONTO_1]}
                          />
                        </TableCell>
                        <TableCell sx={{ padding: "8px" }}>
                          <Controls.InputComponent
                            name={row.MONTO_2}
                            onClick={handleImputChange}
                            value={montoOtros?.[row.MONTO_2]}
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
                onClick={() => guardarTarjetaVentas('OTRO')}
              >
                <Stack direction="column" spacing={0}>
                  <span>{ICON.CHECK}</span>
                  <span>Guardar</span>
                </Stack>
              </Button>
            </Stack>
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
          handleInputFormChange={handleInputSaveObs}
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
    handleInputFormChange(dataForm?.OBSERVACION)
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
          <h2 style={{ textAlign: "center" }}>OBSERVACIÓN DEL CIERRE DE TURNO</h2>
          <textarea 
            placeholder="Ingresa aquí alguna observación del cierre de Turno"
            name="OBSERVACION"
            value={dataForm?.OBSERVACION}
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
