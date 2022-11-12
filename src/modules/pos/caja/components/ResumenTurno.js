import React, { useEffect, useState, useContext } from "react";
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
import { Context } from "../../../../framework/layout/ContainerLayout";
import TecladoNumerico from "../components/TecladoNumerico";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../../EnvConstants";
import { MessageUtil } from "../../../../util/MessageUtil";
import { SecurityUtil } from '../../../../util/SecurityUtil';
import useAdminContext from "../../../../hooks/useAdminContext";
import { useFormTeclado } from '../../../../hooks/useFormTeclado';
import { useFormValidation } from '../../../../hooks/useFormValidation';
import TecladoAlfanumerico from '../../components/TecladoAlfanumerico';

export default function ResumenTurno({ groupComponent, setGroupComponent, data, setData, montos, depositos, montoOtros, setForm, setTipo, total, observacion, tarjetaCredito, despositosC, otros, searchReportCaja }) {
  const [openModal, setOpenModal] = useState(null);
  const [ openModalCaja, setOpenModalCaja ] = useState();
  const [openModalTeclado, setOpenModalTeclado] = useState(false);
  const [nameInputNumeric, setNameInputNumeric] = useState("");
  const {push, goBack} = useHistory()
  const toggleDrawer = () => goBack();

  const handleImputChange = ({target}) => {
    let {name} = target;
    setNameInputNumeric(name);
    setOpenModalTeclado(true);
  };

  const cierreCaja = (update) => {
    let estacion = JSON.parse(window.localStorage.getItem("Estacion"));
    let form = Object.create(data);
    const updateTarjeta = [];
    const updateDeposito = [];
    const updateOtros = [];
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

    despositosC.forEach(deposito => {
      let monto1 = 0;
      let monto2 = 0;

      Object.entries(depositos).forEach(([key, value]) => {
        if (key === deposito.MONTO_1) monto1 = Number(value);
        if (key === deposito.MONTO_2) monto2 = Number(value);
      });
      
      updateDeposito.push({
        ID_TIPO_CANCELACION: deposito.value,
        DESCRIPCION: deposito.label,
        MONTO_DEPOSITO_1: monto1,
        MONTO_DEPOSITO_2: monto2,
      })
    });

    otros.forEach(otro => {
      let monto1 = 0;
      let monto2 = 0;

      Object.entries(montoOtros).forEach(([key, value]) => {
        if (key === otro.MONTO_1) monto1 = Number(value);
        if (key === otro.MONTO_2) monto2 = Number(value);
      });
      
      updateOtros.push({
        ID_TIPO_CANCELACION: otro.value,
        DESCRIPCION: otro.label,
        MONTO_OTROS_1: monto1,
        MONTO_OTROS_2: monto2,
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
      DEPOSITO: updateDeposito,
      OTROS: updateOtros,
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
        FLG_ESTADO: update,
        OBSERVACION: observacion.OBSERVACION,
        TARJETA: updateTarjeta,
        DEPOSITO: updateDeposito,
        OTROS: updateOtros,
      },
      fnOk: ({dataObject}) => {
        if(update) return MessageUtil('success', 'Monto ingresado con exito!', '');

        // localStorage.removeItem('Estacion');
        MessageUtil('success', 'Caja cerrada con exito!', '');
      }
    });
  };

  const openOptionAdminCierreCaja = (validator = false) => {
    if (!validator) return setOpenModalCaja(true);
    else {
      setOpenModal(true);
      cierreCaja(false);
      MessageUtil('success', 'Caja cerrada con exito!', '');
      searchReportCaja();
    }
  };

  const confirmCierre = () => {
    cierreCaja();
    // openOptionAdminCierreCaja()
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
                  onClick={() => {setGroupComponent(6); setForm(montoOtros); setTipo(5)}}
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
              onClick={toggleDrawer}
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
      {openModalCaja && 
        <AccesoAdminModalCierreCaja openModal={openModalCaja} setOpenModal={setOpenModalCaja} openOptionAdminCierreCaja={openOptionAdminCierreCaja}/>
      }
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

const AccesoAdminModalCierreCaja = ({ openModal, setOpenModal, openOptionAdminCierreCaja, setAdmin }) => {
  const { openOptionsAdmin } = useAdminContext();
  const { setLoader } = useContext(Context);
  const { data } = useFormValidation({
    USERNAME: "",
    PASSWORD: "",
  }); // STATE DE INPUTS AL ESCRIBIR
  const {
    nameInputFocus,
    setNameInputFocus,
    handleInputTeclado,
    dataForm,
    setDataForm,
  } = useFormTeclado(data);

  const loginAdmin = async (e) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 383,
      params: { ...dataForm },
      fnOk: (resp) => {
        setLoader(false);
        if (resp.error) {
          MessageUtil("warning", "Advertencia", resp.error);
        } else {
          MessageUtil("success", "Advertencia", resp.message);
          setOpenModal(false);
          openOptionAdminCierreCaja(true);
        }
      },
    });
  };

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xl"
    >
      <Box>
        <Typography variant="h6" component="div" sx={{ textAlign: "center" }}>
          Requerimos Validar tu Identidad
        </Typography>
        <br />
        <Grid container direction="row" spacing={3} justifyContent="center">
          <Grid item xs={8}>
            <Controls.InputComponent
              label="Usuario"
              name="USERNAME"
              value={dataForm.USERNAME}
              onClick={() => handleInputTeclado("USERNAME")}
            />
          </Grid>
          <Grid item xs={8}>
            <Controls.InputComponent
              label="Contraseña"
              name="PASSWORD"
              type="PASSWORD"
              value={dataForm.PASSWORD}
              onClick={() => handleInputTeclado("PASSWORD")}
            />
          </Grid>
          <Grid item xs={8}>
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
                onClick={(e) => loginAdmin(e)}
                className={"button-principal"}
              />
            </Stack>
          </Grid>
        </Grid>
        <br />
      </Box>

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
