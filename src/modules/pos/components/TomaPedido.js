import React, { useEffect, useRef, useState } from "react";
import {
  Paper,
  Box,
  Grid,
  Stack,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
} from "@mui/material";
import { ICON } from "../../../framework/components/form/icons/Icons";
import Controls from "../../../framework/components/Controls";
import TecladoAlfanumerico from "./TecladoAlfanumerico";
import { useFormTeclado } from "../../../hooks/useFormTeclado";

const dataDescuento = [
  { nombre: "Nombre del descuento, Nombre del descuento", dsct: "0000%" },
  { nombre: "Nombre del descuento, Nombre del descuento", dsct: "0000%" },
  { nombre: "Nombre del descuento, Nombre del descuento", dsct: "0000%" },
  { nombre: "Nombre del descuento, Nombre del descuento", dsct: "0000%" },
  { nombre: "Nombre del descuento, Nombre del descuento", dsct: "S/. 0000%" },
  { nombre: "Nombre del descuento, Nombre del descuento", dsct: "S/. 0000%" },
  { nombre: "Nombre del descuento, Nombre del descuento", dsct: "S/. 0000%" },
];

export default function TomaPedido({
  isSave,
  onClick,
  productos,
  setProductos,
  setProductSelect,
  setOpenTeclado,
  setConfirmUngroup
}) {
  const [openModalDelete, setOpenModalDelete] = useState();
  const [openModal, setOpenModal] = useState();
  const [isSend, setIsSend] = useState(null);

  const send = () => {
    setIsSend(true);
  };

  const handleClickPagar = () => {
    if (onClick) {
      onClick();
    }
  };

  const handleClickDelete = (product) => {
    let arrProductos = productos.filter(
      (el) => el.ID_PRODUCTO !== product.ID_PRODUCTO
    );
    setProductos(arrProductos);
  };

  const addQuantity = () => {
    setOpenTeclado(true);
  }

  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper sx={{ display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          <Stack
            direction="row"
            alignItems="stretch"
            justifyContent="space-between"
          >
            <Box
              sx={{
                border: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "20%",
              }}
            >
              000
            </Box>
            <Box
              sx={{
                border: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
              }}
            >
              {ICON.PERSON} USER NAME USER
            </Box>
            <Box
              sx={{
                border: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "70%",
              }}
            >
              N° 1025551154
            </Box>
            <Box
              sx={{
                border: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "50%",
              }}
            >
              DD/MM/AA
            </Box>
          </Stack>

          <Stack direction="row" className={"header-table"}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "50%",
              }}
            >
              {ICON.PERSON} SALÓN
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
              }}
            >
              {ICON.PERSON} 01 Hr 30 min
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
              }}
            >
              {ICON.PERSON} N° 1025551154
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "auto",
              }}
            >
              <Controls.ButtonComponent title="Editar" icon={ICON.EDIT} />
            </Box>
          </Stack>

          <Controls.ButtonComponent
            icon={ICON.ADD}
            title="AÑADIR OBSERVACIÓN"
            className="button-blue"
          />

          <TableContainer sx={{ height: 450 }} className="scrollbar-box">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ padding: "5px 16px" }}>Cant.</TableCell>
                  <TableCell sx={{ padding: "5px 16px" }}>Productos</TableCell>
                  <TableCell sx={{ padding: "5px 16px" }}>Subtotal</TableCell>
                  <TableCell sx={{ padding: "5px 16px" }}>Total</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {productos && productos.length > 0 ? (
                  productos.map((el, index) => (
                    <>
                      <TableRow
                        key={index}
                        sx={{ cursor: "pointer" }}
                        onClick={() => setProductSelect({...el, index})}
                      >
                        <TableCell sx={{ padding: "5px 16px" }}>
                          <span
                            style={{
                              background: "#EBECFF",
                              padding: "8px 10px",
                              borderRadius: "5px",
                            }}
                            onClick={addQuantity}
                          >
                            {el.CANT || "01"}
                          </span>
                        </TableCell>
                        <TableCell sx={{ padding: "5px 16px", width: "120px" }}>
                          {el.NOMBRE}
                          {el.MODIFICADORES &&
                            el.MODIFICADORES.map((modificador, index) => (
                              <React.Fragment key={index}>
                                <span key={index}>
                                  {modificador.VARIANTES &&
                                    modificador.VARIANTES.map((variante, index) => (
                                      <React.Fragment key={index}>
                                        <br />
                                        <span>{modificador.NOMBRE_MODIFI} {variante.NOMBRE} {modificador.CANTIDAD[variante.ID_VARIANTE]}</span>
                                      </React.Fragment>
                                    ))}
                                </span>
                              </React.Fragment>
                            ))}
                        </TableCell>
                        <TableCell sx={{ padding: "5px 16px" }}>S/ 125.00</TableCell>
                        <TableCell sx={{ padding: "5px 16px" }}>
                          <Stack direction="row" alignItems="center" spacing={2}>
                            <span >S/. 125.00</span>

                            {/* <span>S/.{el.total}</span> */}

                            {isSend ? (
                              <Controls.ButtonIconComponent icon={ICON.CHECK} />
                            ) : (
                              <Controls.ButtonIconComponent
                                icon={ICON.DELETE}
                                title="Eliminar"
                                onClick={() => handleClickDelete(el)}
                              />
                            )}
                          </Stack>
                        </TableCell>
                      </TableRow>
                      {el.CANT > 1 && <td colspan={4} className={"table-btn-desagrupar"} onClick={() => setConfirmUngroup(true)} >DESAGRUPAR</td>} 
                    </>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      align="center"
                      colSpan={4}
                      sx={{ padding: "5px 16px" }}
                    >
                      Selecciona los productos que deseen tus clientes
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <Stack
            direction="row"
            justifyContent="flex-end"
            alignItems="center"
            sx={{ paddingRight: 3, background: "#EBECFF" }}
          >
            <h2 style={{ margin: "0px" }}>TOTAL: S/. 000.00</h2>
          </Stack>

          <Stack
            direction="row"
            justifyContent="space-between"
            spacing={1}
            sx={{ padding: "5px 0" }}
          >
            <Button variant="outlined" onClick={() => setOpenModal(true)}>
              <Stack direction="column" spacing={0}>
                <span>{ICON.PERSON}</span>
                <span>DESCTO.</span>
              </Stack>
            </Button>

            {/* <Button variant="outlined" onClick={() => setOpenModal(true)}>
              <Stack direction="column" spacing={0}>
                <span>{ICON.PRINT}</span>
                <span>CUENTA</span>
              </Stack>
            </Button> */}

            <Button variant="outlined">
              <Stack direction="column" spacing={0}>
                <span>{ICON.PRINT}</span>
                <span>CUENTA</span>
              </Stack>
            </Button>

            <Button variant="outlined" onClick={() => setOpenModalDelete(true)}>
              <Stack direction="column" spacing={0}>
                <span>{ICON.DELETE}</span>
                <span>ELIMINAR</span>
              </Stack>
            </Button>

            {/* <Button variant="outlined" onClick={() => setOpenModalDelete(true)}>
              <Stack direction="column" spacing={0}>
                <span>{ICON.DELETE}</span>
                <span>ELIMINAR</span>
              </Stack>
            </Button> */}

            {/* <Button
              endIcon={ICON.SEND}
              className="button-principal"
              variant="outlined"
              onClick={send}
            >
              ENVIAR
            </Button> */}
            {isSave ? (
              <Button
                endIcon={ICON.SEND}
                className="button-principal"
                variant="outlined"
                onClick={handleClickPagar}
              >
                PAGAR
              </Button>
            ) : (
              <Button
                endIcon={ICON.SEND}
                className="button-principal"
                variant="outlined"
              >
                ENVIAR
              </Button>
            )}
          </Stack>

          {openModal && (
            <ModalDSCT openModal={openModal} setOpenModal={setOpenModal} />
          )}

          {openModalDelete && (
            <ModalDelete
              openModalDelete={openModalDelete}
              setOpenModalDelete={setOpenModalDelete}
            />
          )}
        </React.Fragment>
      </Paper>
    </Grid>
  );
}

const ModalDSCT = ({ openModal, setOpenModal }) => {
  const ToolTipText =
    "Aquí mostraremos una breve descripción que complemente la idea del descuento, deberá ser muy breve";

  const [form, setForm] = useState({ SEARCH_DESCTO: "" });
  const {
    nameInputFocus,
    setNameInputFocus,
    resetNameInput,
    handleInputTeclado,
    dataForm,
    setDataForm,
    tableRef,
    nameElementsScroll,
    dataElementSelect,
    setDataElementSelect,
  } = useFormTeclado(form, true, {
    name: "[data-dscto]",
    table: useRef(null),
  });

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>INGRESA DESCUENTO</h2>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            name="SEARCH_DESCTO"
            value={dataForm.SEARCH_DESCTO}
            icon={ICON.SEARCH}
            onClick={() => handleInputTeclado("SEARCH_DESCTO")}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer
            sx={{ height: 200 }}
            ref={tableRef}
            className="scrollbar-box"
          >
            <Table>
              <TableBody>
                {dataDescuento &&
                  dataDescuento.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell
                        sx={{ padding: "10px 0", position: "relative" }}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          spacing={3}
                          data-dscto={JSON.stringify(el)}
                          sx={{
                            padding: "5px 15px",
                            border: "solid 1px #ccc",
                            borderRadius: "5px",
                            position: "relative",
                            zIndex: "100",
                            background: "#FFF",
                          }}
                        >
                          <span>{el.nombre}</span>

                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={3}
                          >
                            <Box>{el.dsct}</Box>
                            <Controls.ButtonIconComponent
                              icon={ICON.INFO}
                              title={ToolTipText}
                            />
                          </Stack>
                        </Stack>
                        {/* <input type="text" style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", zIndex: "1" }} data-id={`descuento_${index}`} /> */}
                      </TableCell>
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
          form={dataForm}
          setForm={setDataForm}
          nameElementsScroll={nameElementsScroll}
          tableOverflow={tableRef}
          dataElementSelect={dataElementSelect}
          setDataElementSelect={setDataElementSelect}
        />
      )}
    </Controls.ModalComponent>
  );
};

const ModalDelete = ({ openModalDelete, setOpenModalDelete }) => {
  const [openModalMotivo, setOpenModalMotivo] = useState();
  const handleModalMotivo = () => {
    // setOpenModalDelete(false)
    setOpenModalMotivo(true);
  };

  return (
    <Controls.ModalComponent
      handleOpen={openModalDelete}
      handleClose={() => setOpenModalDelete(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <h3 style={{ textAlign: "center" }}>
          ¿Desea eliminar los 5 productos seleccionados?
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
              onClick={() => setOpenModalDelete(false)}
            />
            <Controls.ButtonComponent
              title="CONFIRMAR"
              className={"button-principal"}
              onClick={handleModalMotivo}
            />
          </Stack>
        </Grid>

        {openModalMotivo && (
          <ModalDeleteMotivo
            openModalDelete={openModalDelete}
            setOpenModalDelete={setOpenModalDelete}
            openModalMotivo={openModalMotivo}
            setOpenModalMotivo={setOpenModalMotivo}
          />
        )}
      </Grid>
    </Controls.ModalComponent>
  );
};

const ModalDeleteMotivo = ({
  setOpenModalDelete,
  openModalMotivo,
  setOpenModalMotivo,
}) => {
  const closeModal = () => {
    setOpenModalDelete(false);
    setOpenModalMotivo(false);
  };

  const [nameInputFocus, setNameInputFocus] = useState(null);
  const [form, setForm] = useState({ SEARCH_MOTIVO_DELETE: "" });
  const [nameElementsScroll] = useState("[data-motivo-delete]");
  const tableOverflow = useRef(null);
  return (
    <Controls.ModalComponent
      handleOpen={openModalMotivo}
      handleClose={() => setOpenModalMotivo(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>INGRESA MOTIVO DE ELIMINACIÓN</h2>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            name="SEARCH_MOTIVO_DELETE"
            value={form.SEARCH_MOTIVO_DELETE}
            icon={ICON.SEARCH}
            onClick={() => setNameInputFocus("SEARCH_MOTIVO_DELETE")}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer sx={{ height: 200 }} ref={tableOverflow}>
            <Table>
              <TableBody>
                {dataDescuento &&
                  dataDescuento.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell sx={{ padding: "5px 0" }}>
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          spacing={3}
                          data-motivo-delete
                          sx={{
                            padding: "5px 15px",
                            border: "solid 1px #ccc",
                            borderRadius: "5px",
                          }}
                        >
                          <span>{el.nombre}</span>
                        </Stack>
                      </TableCell>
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
              onClick={closeModal}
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
