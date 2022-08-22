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
import ResumenTurno from "../../components/ResumenTurno";
import { Context } from '../../../../framework/layout/ContainerLayout';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { ICON } from "../../../../framework/components/form/icons/Icons";
import Controls from "../../../../framework/components/Controls";
import FooterComponent from '../admin/FooterComponent';
import { useEffect } from "react";

export const CierreCajaPage = memo(() => {
  const { setLoader } = useContext(Context);
  const [groupComponent, setGroupComponent] = useState();
  const [tipoPago, setTipoPago] = useState(null);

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

  const searchTurno = (ID_TURNO) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 391,
      params: {ID_TURNO},
      fnOk: ({dataList}) => {     
        console.log(dataList);
        
        setLoader(false);
      }
    });
  };

  useEffect(() => {
    let estacion = JSON.parse(window.sessionStorage.getItem("Estacion"));
    searchTurno(estacion?.ID_TURNO);
  }, []);

  return (
    <IndexLayout footerBar={<FooterComponent />}>
      <Grid container spacing={2}>
        <ResumenTurno
          groupComponent={groupComponent}
          setGroupComponent={setGroupComponent}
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
          {groupComponent === 2 && (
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
          )}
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
                        <Controls.InputComponent />
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell sx={{ padding: "5px" }}>
                        <Paper sx={{ textAlign: "center", padding: "8px" }}>
                          MASTERCARD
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
                          AMERICAN EXPRESS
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
                          DINERS CULB
                        </Paper>
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent />
                      </TableCell>
                      <TableCell sx={{ padding: "8px" }}>
                        <Controls.InputComponent />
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

                <Button variant="outlined" className="button-principal">
                  <Stack direction="column" spacing={0}>
                    <span>{ICON.CHECK}</span>
                    <span>Guardar</span>
                  </Stack>
                </Button>
              </Stack>
            </Container>
          )}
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
                    <TableRow>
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

                <Button variant="outlined" className="button-principal">
                  <Stack direction="column" spacing={0}>
                    <span>{ICON.CHECK}</span>
                    <span>Guardar</span>
                  </Stack>
                </Button>
              </Stack>
            </Container>
          )}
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
    </IndexLayout>
  );
});
