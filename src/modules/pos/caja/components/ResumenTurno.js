import React, { useEffect, useState } from "react";
import {
  Button,
  Grid,
  Paper,
  Stack,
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
import { useHistory } from "react-router";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import TecladoNumerico from "../components/TecladoNumerico";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../../EnvConstants";
import { MessageUtil } from "../../../../util/MessageUtil";
import { SecurityUtil } from '../../../../util/SecurityUtil';


export default function ResumenTurno({ groupComponent, setGroupComponent, data, setData, montos, tarjetaCredito, depositos, setForm, setTipo, total, observacion, searchReportCaja }) {
  const [openModal, setOpenModal] = useState(null);
  const [openModalTeclado, setOpenModalTeclado] = useState(false);
  const [nameInputNumeric, setNameInputNumeric] = useState("");
  const { push } = useHistory();

  const handleImputChange = ({target}) => {
    let {name} = target;
    setNameInputNumeric(name);
    setOpenModalTeclado(true);
  };

  const cierreCaja = (cierre) => {
    let estacion = JSON.parse(window.localStorage.getItem("Estacion"));
    let form = Object.create(data);
    const updateTarjeta = [];
    tarjetaCredito.forEach(tarjeta => {
      let monto1 = 0;
      let monto2 = 0;
      let monto1Propina = 0;
      let monto2Propina = 0;

      Object.entries(montos).forEach(([key, value]) => {
        if (key === tarjeta.MONTO_1) monto1 = Number(value);
        if (key === tarjeta.MONTO_2) monto2 = Number(value);
        if (key === tarjeta.MONTO_1_PROPINA) monto1Propina = Number(value);
        if (key === tarjeta.MONTO_2_PROPINA) monto2Propina = Number(value);
      });
      
      updateTarjeta.push({
        ID_TARJETA_BANCARIA: tarjeta.value,
        DESCRIPCION: tarjeta.label,
        MONTO_TARJETA_1: monto1,
        MONTO_TARJETA_2: monto2,
        MONTO_TARJETA_1_PROPINA: monto1Propina,
        MONTO_TARJETA_2_PROPINA: monto2Propina,
      })
    });

    console.log({
      ID_TURNO: estacion.ID_TURNO,
      MONTO_EFECTIVO_1: Number(form.MONTO_EFECTIVO_1),
      MONTO_EFECTIVO_2: Number(form.MONTO_EFECTIVO_2),
      MONTO_TARJETA_1: Number(form.MONTO_TARJETA_1),
      MONTO_TARJETA_2: Number(form.MONTO_TARJETA_2),
      MONTO_DEPOSITO_1: Number(form.MONTO_DEPOSITO_1),
      MONTO_DEPOSITO_2: Number(form.MONTO_DEPOSITO_2),
      MONTO_PUNTOS_1: Number(form.MONTO_PUNTOS_1),
      MONTO_PUNTOS_2: Number(form.MONTO_PUNTOS_2),
      MONTO_OTROS_1: Number(form.MONTO_OTROS_1),
      MONTO_OTROS_2: Number(form.MONTO_OTROS_2),
      TOTAL_1: total.TOTAL_1,
      TOTAL_2: total.TOTAL_2,
      FLG_ESTADO: false,
      OBSERVACION: observacion.OBSERVACION,
      TARJETA: updateTarjeta,
    });

    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 390,
      params: {
        ID_TURNO: estacion.ID_TURNO,
        ID_TIENDA: estacion.ID_TIENDA,
        ID_TURNO_TARJETA: estacion.ID_TURNO_TARJETA,
        MONTO_EFECTIVO_1: Number(form.MONTO_EFECTIVO_1),
        MONTO_EFECTIVO_2: Number(form.MONTO_EFECTIVO_2),
        MONTO_TARJETA_1: Number(form.MONTO_TARJETA_1),
        MONTO_TARJETA_2: Number(form.MONTO_TARJETA_2),
        MONTO_DEPOSITO_1: Number(form.MONTO_DEPOSITO_1),
        MONTO_DEPOSITO_2: Number(form.MONTO_DEPOSITO_2),
        MONTO_PUNTOS_1: Number(form.MONTO_PUNTOS_1),
        MONTO_PUNTOS_2: Number(form.MONTO_PUNTOS_2),
        MONTO_OTROS_1: Number(form.MONTO_OTROS_1),
        MONTO_OTROS_2: Number(form.MONTO_OTROS_2),
        TOTAL_1: total.TOTAL_1,
        TOTAL_2: total.TOTAL_2,
        FLG_ESTADO: cierre,
        OBSERVACION: observacion.OBSERVACION,
        TARJETA: updateTarjeta,
      },
      fnOk: ({dataObject}) => {
        if(cierre) return MessageUtil('success', 'Monto ingresado con exito!', '');
        localStorage.removeItem('Estacion');
        // let {ID_TURNO, FLG_ESTADO_TURNO, ...updateEstacion} = estacion;
        // window.localStorage.setItem("Estacion", JSON.stringify(updateEstacion))
        MessageUtil('success', 'Caja cerrada con exito!', '');
      }
    });
  };

  const confirmCierre = () => {
    setOpenModal(true);

    cierreCaja(false);
    // searchReportCaja();
  };
  
  useEffect(() => {
    cierreCaja(true);
  }, [total]);


  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper
        sx={{
          height: "100%",
        }}
      >
        <h2 className="css-font-blue" style={{ textAlign: "center" }}>
          RESUMEN TURNO
        </h2>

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
                  <Paper 
                    sx={{ textAlign: "center", padding: "8px" }} 
                    className={groupComponent === 1 ? "button-blue" : ""}
                    onClick={() => setGroupComponent(1)}
                  >
                    EFECTIVO APERTURA
                  </Paper>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent name="MONTO_APERTURA_1" value={data.MONTO_APERTURA_1}/>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent name="MONTO_APERTURA_2" value={data.MONTO_APERTURA_2}/>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ padding: "5px" }}>
                  <Paper 
                  sx={{ textAlign: "center", padding: "8px" }}
                  className={groupComponent === 2 ? "button-blue" : ""}
                  onClick={() => setGroupComponent(2)}
                  >
                    EFECTIVO VENTAS
                  </Paper>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent name="MONTO_EFECTIVO_1" onClick={handleImputChange} value={data.MONTO_EFECTIVO_1}/>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent name="MONTO_EFECTIVO_2" onClick={handleImputChange} value={data.MONTO_EFECTIVO_2}/>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ padding: "5px" }}>
                  <Paper 
                  sx={{ textAlign: "center", padding: "8px" }}
                  className={groupComponent === 3 ? "button-blue" : ""}
                  onClick={() => {setGroupComponent(3); setForm(montos); setTipo(3)}}
                  >
                    TARJETA VENTAS
                  </Paper>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent name="MONTO_TARJETA_1" value={data.MONTO_TARJETA_1}/>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent name="MONTO_TARJETA_2" value={data.MONTO_TARJETA_2}/>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ padding: "5px" }}>
                  <Paper 
                  sx={{ textAlign: "center", padding: "8px" }}
                  className={groupComponent === 4 ? "button-blue" : ""}
                  onClick={() => {setGroupComponent(4); setForm(depositos); setTipo(4)}}
                  >
                    DEPÓSITOS
                  </Paper>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent name="MONTO_DEPOSITO_1" value={data.MONTO_DEPOSITO_1}/>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent name="MONTO_DEPOSITO_2" value={data.MONTO_DEPOSITO_2}/>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ padding: "5px" }}>
                  <Paper 
                  sx={{ textAlign: "center", padding: "8px" }}
                  className={groupComponent === 5 ? "button-blue" : ""}
                  onClick={() => setGroupComponent(5)}
                  >
                    PUNTOS VIDA
                  </Paper>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent name="MONTO_PUNTOS_1" onClick={handleImputChange} value={data.MONTO_PUNTOS_1} />
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent name="MONTO_PUNTOS_2" onClick={handleImputChange} value={data.MONTO_PUNTOS_2}/>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ padding: "5px" }}>
                  <Paper 
                  sx={{ textAlign: "center", padding: "8px" }}
                  className={groupComponent === 6 ? "button-blue" : ""}
                  onClick={() => setGroupComponent(6)}
                  >
                    OTROS
                  </Paper>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent name="MONTO_OTROS_1" value={data.MONTO_OTROS_1}/>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent name="MONTO_OTROS_2" value={data.MONTO_OTROS_2}/>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ padding: "5px" }}>
                  <Paper 
                  sx={{ textAlign: "center", padding: "8px" }}
                  className={groupComponent === 7 ? "button-blue" : ""}
                  onClick={() => setGroupComponent(7)}
                  >
                    MONTO FINAL EN CAJA
                  </Paper>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent name="TOTAL_1" value={total.TOTAL_1}/>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent name="TOTAL_2" value={total.TOTAL_2}/>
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
              title="VOLVER"
              className={"button-secondary"}
            />
            <Controls.ButtonComponent
              title="CONFIRMAR"
              className={"button-principal"}
              onClick={() => confirmCierre()}
            />
          </Stack>
        </Grid>

        {openModal && (
          <ModalEmisionCredito
            openModal={openModal}
            setOpenModal={setOpenModal}
          />
        )}
        {openModalTeclado && (
        <TecladoNumerico
          openModalTecladoNumerico={openModalTeclado}
          setOpenModalTecladoNumerico={setOpenModalTeclado}
          type={"decimal"}
          formNumeric={data}
          setFormNumeric={setData}
          nameInputNumeric={nameInputNumeric}
          setNameInputNumeric={setNameInputNumeric}
        />
      )}
      </Paper>
    </Grid>
  );
}

const ModalEmisionCredito = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="column">
        <Grid item xs={12}>
          <Box sx={{ width: "380px" }}>
            <h3 style={{ textAlign: "center" }} className="css-font-blue">
              El turno de caja se ha cerrado éxitosamente.
            </h3>
            <br />
            <Stack
              spacing={2}
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              <Controls.ButtonComponent
                title="CONFIRMAR"
                className={"button-principal"}
                // onClick={() => setOpenModal(false)}
                onClick={() => SecurityUtil.setLogout()}
              />
            </Stack>
          </Box>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};
