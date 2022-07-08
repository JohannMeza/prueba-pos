import React, { useEffect, useRef, useState } from "react";
import {
  Paper,
  Box,
  Grid,
  Stack,
  TableContainer,
  Table,
  TableBody,
  TableRow,
  TableCell,
  Button,
  ButtonGroup,
  Typography,
} from "@mui/material";
import { ICON } from "../../../framework/components/form/icons/Icons";
import Controls from "../../../framework/components/Controls";
import TecladoAlfanumerico from "./TecladoAlfanumerico";
import TarjetaVisa from '../../../assets/img/tarjeta-visa.svg'
import TarjetaDinersClub from '../../../assets/img/tarjeta-diners-club.svg'
import TarjetaMasterCard from '../../../assets/img/tarjeta-mastercard.svg'
import TarjetaAmericanExpress from '../../../assets/img/tarjeta-american-express.svg'
import "./ProcesoPago.css"

const tipeCancelacionProductos = [
  { type: "CUENTAS CORRIENTES" },
  { type: "CUENTAS POR COBRAR" },
  { type: "SODEXO" },
  { type: "CUPON DE DESCUENTO PSA" },
  { type: "GIFCARD PSA" },
  { type: "RAPPI" },
  { type: "PAGO LINK" },
]

const tipeCortesias = [
  { type: "MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA" },
  { type: "MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA" },
  { type: "MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA" },
  { type: "MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA" },
  { type: "MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA" },
  { type: "MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA" },
  { type: "MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA" },
]

export default function ProcesoPago() {
  const [openModal, setOpenModal] = useState(null);
  const [openModalCortesias, setOpenModalCortesias] = useState(null);
  const [openModalNombreCliente, setOpenModalNombreClientes] = useState(null);
  const [openModalDinero, setOpenModalDinero] = useState(null);
  const [openModalTarjeta, setOpenModalTarjeta] = useState(null);
  const [tipoPago, setTipoPago] = useState(null);
  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
        }}
      >
        <Stack direction="column" spacing={1}>
          <ButtonGroup variant="contained" aria-label="outlined primary button group" sx={{ width: '100%',textAlign: 'center',display: 'flex',flexDirection: 'row',}}>
            <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4} >
                <Controls.ButtonComponent title="BOLETA" className={(tipoPago === 1 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                onClick={() => setTipoPago(1)}/>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                <Controls.ButtonComponent title="BOLETA CON DNI" className={(tipoPago === 2 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                onClick={() => setTipoPago(2)}/>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                <Controls.ButtonComponent title="FACTURA" className={(tipoPago === 3 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                onClick={() => setTipoPago(3)}/>
            </Grid>
          </ButtonGroup>

          <Controls.InputComponent 
            label="Añadir Datos de Cliente"
            onClick={() => setOpenModalNombreClientes(true)}
          />
          <Grid container>
            <Grid item xs={6}>
              <Button
                sx={{ width: "100%", border: "1px solid #ccc" }}
                className="button-blue"
              >
                EFECTIVO
              </Button>

              <Stack direction="row" flexWrap="wrap" sx={{ height: "119px" }}>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }} onClick={() => setOpenModalDinero(true)}>
                  SOLES
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }}>
                  DÓLARES
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }} onClick={() => setOpenModalCortesias(true)}>
                  COSTESÍAS
                </Button>
                <Button
                  sx={{ width: "50%", outline: "1px solid #ccc" }}
                  onClick={() => setOpenModal(true)}
                >
                  OTROS
                </Button>
              </Stack>
            </Grid>

            <Grid item xs={6}>
              <Button 
              sx={{ width: "100%", border: "1px solid #ccc" }}
              className="button-light-600"
              >
                TARJETAS
              </Button>

              <Stack direction="row" flexWrap="wrap" sx={{ height: "119px" }}>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }} onClick={() => setOpenModalTarjeta(true)} >
                  <img src={TarjetaVisa} alt="" />
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }} onClick={() => setOpenModalTarjeta(true)} >
                  <img src={TarjetaAmericanExpress} alt="" />
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }} onClick={() => setOpenModalTarjeta(true)} >
                  <img src={TarjetaMasterCard} alt="" />
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }} onClick={() => setOpenModalTarjeta(true)} >
                  <img src={TarjetaDinersClub} alt="" />
                </Button>
              </Stack>
            </Grid>
          </Grid>

          <Stack direction="column" spacing={2}>
            <Paper>
              <Stack direction="row" justifyContent="space-between" spacing={2}>
                <Stack direction="row" spacing={2}>
                  <span>{ICON.PERSON}</span>
                  <Typography variant="subtitle1" component="div">TARJETA</Typography>
                </Stack>

                <Stack direction="row" spacing={2}>
                  <Typography variant="subtitle1" component="div">S/. 0000.00</Typography>
                  <Controls.ButtonIconComponent icon={ICON.DELETE} title="Eliminar" />
                </Stack>
              </Stack>
            </Paper>

            <Paper>
              <Stack direction="row" justifyContent="space-between" spacing={2}>
                <Stack direction="row" spacing={2}>
                  <span>{ICON.PERSON}</span>
                  <Typography variant="subtitle1" component="div">EFECTIVO</Typography>
                </Stack>

                <Stack direction="row" spacing={2}>
                  <Typography variant="subtitle1" component="div">S/. 0000.00</Typography>
                  <Controls.ButtonIconComponent icon={ICON.DELETE} title="Eliminar" />
                </Stack>
              </Stack>
            </Paper>

            <Paper>
              <Stack direction="row" justifyContent="space-between" spacing={2}>
                <Stack direction="row" spacing={2}>
                  <span>{ICON.PERSON}</span>
                  <Typography variant="subtitle1" component="div">EFECTIVO</Typography>
                </Stack>

                <Stack direction="row" spacing={2}>
                  <Typography variant="subtitle1" component="div">S/. 0000.00</Typography>
                  <Controls.ButtonIconComponent icon={ICON.DELETE} title="Eliminar" />
                </Stack>
              </Stack>
            </Paper>
          </Stack>
        </Stack>

        <TableContainer>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell sx={{ padding: "8px 10px" , border: "1px solid #ccc" }} align="right">MONTO INGRESADO</TableCell>
                <TableCell sx={{ padding: "8px 10px" , border: "1px solid #ccc" }} align="center">S/. 00000.00</TableCell>
              </TableRow>

              <TableRow>
                <TableCell sx={{ padding: "8px 10px" , border: "1px solid #ccc" }} align="right">MONTO RESTANTE</TableCell>
                <TableCell sx={{ padding: "8px 10px" , border: "1px solid #ccc" }} align="center">S/. 00000.00</TableCell>
              </TableRow>

              <TableRow>
                <TableCell sx={{ padding: "8px 10px" , border: "1px solid #ccc" }} align="right">VUELTO</TableCell>
                <TableCell sx={{ padding: "8px 10px" , border: "1px solid #ccc" }} align="center">S/. 00000.00</TableCell>
              </TableRow>

              <TableRow sx={{ background: "#070942" }}>
                <TableCell sx={{ padding: "8px 10px", border: "1px solid #ccc", color: "#fff" }} align="right">
                  PAGAR
                </TableCell>
                <TableCell sx={{ padding: "8px 10px" , border: "1px solid #ccc" }} align="center">
                  <Stack
                    direction="row"
                    justifyContent="center"
                    spacing={2}
                    alignItems="center"
                    sx={{ color: "#fff" }}
                  >
                    <span>S/. 00000.00</span>
                    <span>{ICON.KEY_RIGHT}</span>
                  </Stack>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {openModal && (
        <ModalCancelarProductos
          openModal={openModal}
          setOpenModal={setOpenModal}
        />
      )}

      {openModalCortesias && (
        <ModalCortesias
          openModal={openModalCortesias}
          setOpenModal={setOpenModalCortesias}
        />
      )}

      {openModalNombreCliente && (
        <ModalNombreCliente
          openModal={openModalNombreCliente}
          setOpenModal={setOpenModalNombreClientes}
        />
      )}

      {openModalDinero && (
        <ModalDinero 
          openModal={openModalDinero}
          setOpenModal={setOpenModalDinero}
        />
      )}

      {openModalTarjeta && (
        <ModalTarjeta
          openModal={openModalTarjeta}
          setOpenModal={setOpenModalTarjeta}
        />
      )}
    </Grid>
  );
}

const ModalCancelarProductos = ({ openModal, setOpenModal }) => {
  const [form, setForm] = useState({ SEARCH_CANCELAR: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  const tableOverflow = useRef(null); // SCROLL CON LAS FECHAS DE ARRIBA Y ABAJO - se necesita para calcular el alto de la caja del scroll
  const [nameElementsScroll] = useState("[data-cancelar]") // elementos en el que se desplazara 
  
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>SELECCIONA EL TIPO DE CANCELACIÓN DE PRODUCTOS</h2>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            name="SEARCH_CANCELAR"
            value={form.SEARCH_CANCELAR}
            icon={ICON.SEARCH}
            onClick={() => setNameInputFocus("SEARCH_CANCELAR")}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer sx={{ height: 200 }} ref={tableOverflow} className="scrollbar-box">
            <Table>
              <TableBody>
                {tipeCancelacionProductos &&
                  tipeCancelacionProductos.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell data-cancelar sx={{ padding: "10px", position: "relative" }}><span>{el.type}</span></TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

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
            />
          </Stack>
        </Grid>
      </Grid>

      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={form}
          setForm={setForm}
          nameElementsScroll={nameElementsScroll}
          tableOverflow={tableOverflow}
        />
      )}
    </Controls.ModalComponent>
  );
};

const ModalCortesias = ({ openModal, setOpenModal }) => {
  const [openModalSuccess, setOpenModalSuccess] = useState(null);
  
  const [form, setForm] = useState({ SEARCH_CANCELAR: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  const tableOverflow = useRef(null); // SCROLL CON LAS FECHAS DE ARRIBA Y ABAJO - se necesita para calcular el alto de la caja del scroll
  const [nameElementsScroll] = useState("[data-cancelar]") // elementos en el que se desplazara 
  
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>SELECCIONA MOTIVO DE CORTESÍA</h2>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            name="SEARCH_CANCELAR"
            value={form.SEARCH_CANCELAR}
            icon={ICON.SEARCH}
            onClick={() => setNameInputFocus("SEARCH_CANCELAR")}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer sx={{ height: 190 }} ref={tableOverflow} className="scrollbar-box">
            <Table>
              <TableBody>
                {tipeCortesias &&
                  tipeCortesias.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell data-cancelar sx={{ padding: "10px", position: "relative" }}><span>{el.type}</span></TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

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
              onClick={() => setOpenModalSuccess(true)}
            />
          </Stack>
        </Grid>
      </Grid>

      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={form}
          setForm={setForm}
          nameElementsScroll={nameElementsScroll}
          tableOverflow={tableOverflow}
        />
      )}

      { openModalSuccess && <ModalSuccess openModal={openModalSuccess} setOpenModal={setOpenModalSuccess} /> }
    </Controls.ModalComponent>
  );
};

const ModalNombreCliente = ({ openModal, setOpenModal }) => {
  const [openModalSuccess, setOpenModalSuccess] = useState(null);

  const [form, setForm] = useState({ SEARCH_CANCELAR: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  const [openModalDatosCliente, setOpenModalDatosCliente] = useState(null)
  
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>INGRESA NOMBRE O DNI DE CLIENTE</h2>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            name="SEARCH_CANCELAR"
            value={form.SEARCH_CANCELAR}
            icon={ICON.SEARCH}
            onClick={() => setNameInputFocus("SEARCH_CANCELAR")}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer sx={{ height: 190 }} className="scrollbar-box">
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell sx={{ padding: "10px", position: "relative" }}>
                    <Stack direction="row" justifyContent="space-between">
                      <span>USUARIO NO ENCONTRADO</span>
                      <Controls.ButtonComponent 
                        title="AÑADIR CLIENTE"
                        icon={ICON.ACCOUNT}
                        className="button-secondary"
                        onClick={() => setOpenModalDatosCliente(true)}
                      />
                    </Stack>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>

      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={form}
          setForm={setForm}
        />
      )}

      {openModalDatosCliente && (
        <ModalDatosCliente
          openModal={openModalDatosCliente}
          setOpenModal={setOpenModalDatosCliente}
        />
      )}

      { openModalSuccess && <ModalSuccess openModal={openModalSuccess} setOpenModal={setOpenModalSuccess} /> }
    </Controls.ModalComponent>
  );
};

const ModalDatosCliente = ({ openModal, setOpenModal }) => {
  const [form, setForm] = useState({ DNI: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>COMPLETA DATOS DE CLIENTE</h2>
        </Grid>

        <br />

        <Grid item xs={12} sx={{ height: "200px", overflow: "auto" }} className="scrollbar-box">
          <Box
          sx={{
            padding: "5px 15px",
            border: "solid 1px #ccc",
            borderRadius: "5px",
            position: "relative",
            zIndex: "100",
            background: "#FFF",
          }}
          onClick={() => setNameInputFocus("DNI")}
          >
            <Typography variant="subtitle1" component="b">DNI DEL CLIENTE</Typography>
            <Typography variant="subtitle2" component="div">{form.DNI}</Typography>
          </Box>
          <br />
          <Box
          sx={{
            padding: "5px 15px",
            border: "solid 1px #ccc",
            borderRadius: "5px",
            position: "relative",
            zIndex: "100",
            background: "#FFF",
          }}
          >
            <Typography variant="subtitle1" component="b">NOMBRES Y APELLIDOS</Typography>
            <Typography variant="subtitle2" component="div">Esre campo se cargará automáticamente</Typography>
          </Box>
          <br />
          <Box
          sx={{
            padding: "5px 15px",
            border: "solid 1px #ccc",
            borderRadius: "5px",
            position: "relative",
            zIndex: "100",
            background: "#FFF",
          }}
          >
            <Stack direction="row" justifyContent="space-between">
              <Box>
                <Typography variant="subtitle1" component="b">DIRECCION 1</Typography>
                <Typography variant="subtitle2" component="div">Ingresa la dirección de Cliente</Typography>
              </Box>

              <Controls.ButtonComponent
                icon={ICON.ADD}
                title="DIRECCIÓN"
              />
            </Stack>
          </Box>
          <br />
          <Box
          sx={{
            padding: "5px 15px",
            border: "solid 1px #ccc",
            borderRadius: "5px",
            position: "relative",
            zIndex: "100",
            background: "#FFF",
          }}
          >
            <Stack direction="row" justifyContent="space-between">
              <Box>
                <Typography variant="subtitle1" component="b">TELÉFONO 1</Typography>
                <Typography variant="subtitle2" component="div">Ingresa el teléfono de Cliente</Typography>
              </Box>

              <Controls.ButtonComponent
                icon={ICON.ADD}
                title="TELÉFONO"
              />
            </Stack>
          </Box>
        </Grid>
      </Grid>
           
      {nameInputFocus && (
          <TecladoAlfanumerico
            nameInputFocus={nameInputFocus}
            setNameInputFocus={setNameInputFocus}
            form={form}
            setForm={setForm}
          />
        )}
        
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
            />
          </Stack>
        </Grid>
    </Controls.ModalComponent>
  );
}

const ModalSuccess = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <h3 style={{ textAlign: "center" }}>Operación realizada con éxito</h3>

        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="CONTINUAR"
              className={"button-principal"}
              onClick={() => setOpenModal(false)}
            />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};

const numbers = [
  { id: "NUMBER", value: "7" },
  { id: "NUMBER", value: "8" },
  { id: "NUMBER", value: "9" },
  { id: "NUMBER", value: "4" },
  { id: "NUMBER", value: "5" },
  { id: "NUMBER", value: "6" },
  { id: "NUMBER", value: "1" },
  { id: "NUMBER", value: "2" },
  { id: "NUMBER", value: "3" },
  { id: "NUMBER", value: "0" },
]

const ModalDinero = ({ openModal, setOpenModal, type = "decimal" }) => {
  const [enteredNumber, setEnteredNumber] = useState();
  const [monto, setMonto] = useState();

  const actionTeclas = (value, number) => {
    if (value === "NUMBER") {
      if (type === "decimal") {
        const unirTodosNumeros = enteredNumber.split(".").join("") + number;
        let separarNumerosBeforePoint = unirTodosNumeros.split("")
  
        if (separarNumerosBeforePoint[0] === "0") {
          separarNumerosBeforePoint = separarNumerosBeforePoint.slice(1, unirTodosNumeros.split("").length - 2).join("")
        } else {
          separarNumerosBeforePoint = separarNumerosBeforePoint.slice(0, unirTodosNumeros.split("").length - 2).join("")
        }
  
        let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(unirTodosNumeros.split("").length - 2, unirTodosNumeros.split("").length).join("")
        let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint;
  
        setEnteredNumber(numeroFinal)
      }
    }
  }

  const handleDelete = () => {
    if (type === "number") {
      const arrNumbers = enteredNumber.toString().split("");
      arrNumbers.splice(-1, 1)
      setEnteredNumber(arrNumbers.join("") || "0")
    }

    if (type === "decimal") {
      const unirTodosNumeros = enteredNumber.split(".").join("");
      let longTotal = unirTodosNumeros.split("").length;
      let separarNumerosBeforePoint = unirTodosNumeros.split("").slice(0, longTotal - 3).join("") || "0"
  
      let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(longTotal - 3, longTotal)
      separarNumerosAfterPoint.pop()
      let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint.join("");
      
      setEnteredNumber(numeroFinal)
    }
  }

  const handleClickOperation = (value) => {
    if (type === "decimal") {
      if (parseInt(enteredNumber) === 0 && value === -1) return; 
      setEnteredNumber((parseFloat(enteredNumber) + value).toFixed(2))
    }
    
  }

  const closeModal = () => {
    setOpenModal(false)
  }

  const handleEnter = () => {
    setOpenModal(false)
    setMonto(enteredNumber)
  }

  useEffect(() => {
    if (type === "decimal") {
      setEnteredNumber("0.00")
    }
  }, [])

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={closeModal}
      maxWidth="xs"
      title={"Ingresa Cantidad"}
    >
      <div className="teclado__result">
        S/. {enteredNumber}
      </div>
      
      <div className="teclado__button-def">
        <div onClick={() => setEnteredNumber("10.00")} >S/. 10</div>
        <div onClick={() => setEnteredNumber("20.00")} >S/. 20</div>
        <div onClick={() => setEnteredNumber("50.00")} >S/. 50</div>
        <div onClick={() => setEnteredNumber("100.00")} >S/. 100</div>
      </div>

      <div className='tecladoNumerico'>
        <div className="teclado__delete tecladoNumerico__button" onClick={handleDelete}><span>{ICON.BACKSPACE}</span></div>
        
        <div className="teclado__numeros">
          { numbers && 
            numbers.map(el => 
            <div key={`number_${el.value}`} onClick={() => actionTeclas(el.id, el.value)} className="tecladoNumerico__button" >
              {el.value}
            </div>
          )}
        </div>

        <div className="teclado__enter tecladoNumerico__button" onClick={handleEnter}>
          <span>ENTER </span>
          <span>{ICON.ENTER}</span>
        </div>
      </div>
    </Controls.ModalComponent>
  )
}

const ModalTarjeta = ({ openModal, setOpenModal, type = "decimal" }) => {
  const [enteredNumber, setEnteredNumber] = useState();
  const [monto, setMonto] = useState();
  const [tipoPago, setTipoPago] = useState();

  const actionTeclas = (value, number) => {
    if (value === "NUMBER") {
      if (type === "decimal") {
        const unirTodosNumeros = enteredNumber.split(".").join("") + number;
        let separarNumerosBeforePoint = unirTodosNumeros.split("")
  
        if (separarNumerosBeforePoint[0] === "0") {
          separarNumerosBeforePoint = separarNumerosBeforePoint.slice(1, unirTodosNumeros.split("").length - 2).join("")
        } else {
          separarNumerosBeforePoint = separarNumerosBeforePoint.slice(0, unirTodosNumeros.split("").length - 2).join("")
        }
  
        let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(unirTodosNumeros.split("").length - 2, unirTodosNumeros.split("").length).join("")
        let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint;
  
        setEnteredNumber(numeroFinal)
      }
    }
  }

  const handleDelete = () => {
    if (type === "number") {
      const arrNumbers = enteredNumber.toString().split("");
      arrNumbers.splice(-1, 1)
      setEnteredNumber(arrNumbers.join("") || "0")
    }

    if (type === "decimal") {
      const unirTodosNumeros = enteredNumber.split(".").join("");
      let longTotal = unirTodosNumeros.split("").length;
      let separarNumerosBeforePoint = unirTodosNumeros.split("").slice(0, longTotal - 3).join("") || "0"
  
      let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(longTotal - 3, longTotal)
      separarNumerosAfterPoint.pop()
      let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint.join("");
      
      setEnteredNumber(numeroFinal)
    }
  }

  const handleClickOperation = (value) => {
    if (type === "decimal") {
      if (parseInt(enteredNumber) === 0 && value === -1) return; 
      setEnteredNumber((parseFloat(enteredNumber) + value).toFixed(2))
    }
    
  }

  const closeModal = () => {
    setOpenModal(false)
  }

  const handleEnter = () => {
    setOpenModal(false)
    setMonto(enteredNumber)
  }

  useEffect(() => {
    if (type === "decimal") {
      setEnteredNumber("0.00")
    }
  }, [])

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={closeModal}
      maxWidth="xs"
      title={"Ingresa Cantidad"}
    >
      <Typography 
      variant="h6" 
      component="b" 
      className="button-light-blue"
      sx={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        heigth: "40px", 
        width: "120px"
      }}>
        0000
      </Typography>

      <br />

      <ButtonGroup variant="contained" aria-label="outlined primary button group" sx={{ width: '100%',textAlign: 'center',display: 'flex',flexDirection: 'row',}}>
        <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6} >
            <Controls.ButtonComponent title="CONSUMO" className={(tipoPago === 1 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
            onClick={() => setTipoPago(1)}/>
        </Grid>
        <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
            <Controls.ButtonComponent title="PROPINA" className={(tipoPago === 2 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
            onClick={() => setTipoPago(2)}/>
        </Grid>
      </ButtonGroup>

      <br />
      
      <div className="teclado__result">
        S/. {enteredNumber}
      </div>
      
      <div className="teclado__button-def">
        <div onClick={() => setEnteredNumber("10.00")} >S/. 10</div>
        <div onClick={() => setEnteredNumber("20.00")} >S/. 20</div>
        <div onClick={() => setEnteredNumber("50.00")} >S/. 50</div>
        <div onClick={() => setEnteredNumber("100.00")} >S/. 100</div>
      </div>

      <div className='tecladoNumerico'>
        <div className="teclado__delete tecladoNumerico__button" onClick={handleDelete}><span>{ICON.BACKSPACE}</span></div>
        
        <div className="teclado__numeros-proceso-pago teclado__numeros">
          { numbers && 
            numbers.map(el => 
            <div key={`number_${el.value}`} onClick={() => actionTeclas(el.id, el.value)} className="tecladoNumerico__button" >
              {el.value}
            </div>
          )}
        </div>

        <div className="teclado__enter tecladoNumerico__button" onClick={handleEnter}>
          <span>ENTER </span>
          <span>{ICON.ENTER}</span>
        </div>
      </div>
    </Controls.ModalComponent>
  )
}