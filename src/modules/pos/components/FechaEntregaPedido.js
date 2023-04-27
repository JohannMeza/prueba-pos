import React, { useState, useRef, useContext, useEffect } from "react";
import {
  Box,
  Grid,
  Stack,
  Button,
  Paper,
  Table,
  TableCell,
  TableRow,
  TableContainer,
  TableBody,
  Typography,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import Controls from "../../../framework/components/Controls";
import { ICON } from "../../../framework/components/form/icons/Icons";
import TecladoAlfanumerico from "./TecladoAlfanumerico";
import { useFormValidation } from "../../../hooks/useFormValidation";
import { useFormTeclado } from "../../../hooks/useFormTeclado";
import { Context } from "../../../framework/layout/ContainerLayout";
import { LoadUtil } from "../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../EnvConstants";
import { MessageUtil } from "../../../util/MessageUtil";
import { useHistory } from "react-router";
import { frontPath } from "../../../constants/path";
import { DateUtil } from "../../../util/DateUtil";

const initialState = {
  NOMBRE: "",
  DIRECCION: "",
  TELEFONO: "",
  FECHA_ENTREGA: DateUtil.getDate,
  DESDE: "",
  HASTA: ""
};

export default function FechaEntregaPedido({ dataCabecera, toggleDrawer, redirigirPedido, getDataCabecera }) {
  const validate = (fieldValues = data) => {
    let temp = { ...errors };
    if ("NOMBRE" in fieldValues) {
      temp.NOMBRE =
        fieldValues.NOMBRE === "" ? "El campo Nombre de cliente es Requerido!" : "";
    }
    if ("DIRECCION" in fieldValues) {
      temp.DIRECCION =
        fieldValues.DIRECCION === ""
          ? "El campo Dirección es Requerido!"
          : "";
    }
    if ("FECHA_ENTREGA" in fieldValues) {
      temp.FECHA_ENTREGA =
        fieldValues.FECHA_ENTREGA === ""
          ? "El campo Fecha de Entrega es Requerido!"
          : "";
    }
    if ("DESDE" in fieldValues) {
      temp.DESDE =
        fieldValues.DESDE === ""
          ? "El campo Desde es Requerido!"
          : "";
    }
    if ("HASTA" in fieldValues) {
      temp.HASTA =
        fieldValues.HASTA === ""
          ? "El campo Hasta es Requerido!"
          : "";
    }
    setErrors({ ...temp });

    if (fieldValues === data) {
      return Object.values(temp).every((x) => x === "");
    }
  };
  const { setLoader } = useContext(Context);

  const [openModalSave, setOpenModalSave] = useState();
  const [openModalSearchCliente, setOpenModalSearchCliente] = useState(null);
  const { push } = useHistory();
  const [form, setForm] = useState({ TEXTO_BUSQUEDA: "" });
  const {data, setData, errors, setErrors, handleInputFormChange, resetForm} = useFormValidation({...initialState, OBSERVACION: dataCabecera.OBSERVACION}, true, validate);
  const [isSave, setIsSave] = useState(null);
  const [modalObservaciones, setModalObservaciones] = useState(false);
  const saveCliente = () => {
    if (validate()) {
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
        queryId: 353,
        params: {
          ...data,
          ID_PEDIDO: dataCabecera.ID_PEDIDO
        },
        fnOk: (resp) => {
          if (resp.error) {
            let {message, title, type} = JSON.parse(resp.error)
            MessageUtil(type, title, message)
            return
          }

          setLoader(false);
          redirigirPedido();
          MessageUtil("success", "En hora buena!!", resp.message)
        },
        fnError: (error) => {
          console.log(error)
        }
      });  
    }
  }

  const entregarPedido = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 409,
      params: { ID_PEDIDO: dataCabecera.ID_PEDIDO, ID_PEDIDO_PROGRAMADO: data.ID_PEDIDO_PROGRAMADO },
      fnOk: (resp) => {
        if (resp.message) MessageUtil("success", "En hora buena!!", resp.message)
        if (resp.error) MessageUtil("warning", "Error", resp.error)
      }
    })
  }

  useEffect(() => validate(), [data])

  useEffect(() => {
    if (dataCabecera.PEDIDO_PROGRAMADO) {
      setData({...JSON.parse(dataCabecera.PEDIDO_PROGRAMADO)[0], OBSERVACION: dataCabecera.OBSERVACION})
      setIsSave(true)
    }
   }, [dataCabecera])

  return (
    <Grid item xs={6}>
      <Stack
        direction="column"
        justifyContent="space-between"
        sx={{ height: "100%" }}
      >
        <Box>
          {/* <Box>
            <Controls.InputSearchComponent
              label="Búsqueda de cliente"
              name="TEXTO_BUSQUEDA"
              icon={ICON.SEARCH}
              value={form.TEXTO_BUSQUEDA}
              disabled={(isSave) ? true : false}
            />
          </Box> */}
          {/* <br /> */}
          <Stack direction="column" spacing={2}>
            <Controls.InputComponent
              label="Nombre"
              name="NOMBRE"
              value={data.NOMBRE}
              icon={ICON.PERSON}
              onClick={() => (isSave) ? false : setOpenModalSearchCliente(true)}
              disabled={isSave ? true: false}
            />
            <Controls.InputComponent
              label="Dirección"
              name="DIRECCION"
              value={data.DIRECCION}
              icon={ICON.PERSON}
              disabled={isSave ? true: false}
            />
            <Controls.InputComponent
              label="Teléfono"
              name="TELEFONO"
              value={data.TELEFONO}
              icon={ICON.PERSON}
              disabled={isSave ? true: false}
            />
          </Stack>
          <Stack direction="row" justifyContent="space-between" spacing={2}>
            <Box sx={{ width: "100%" }}>
              <h3>Fecha de Entrega</h3>
              <Controls.InputComponent
                type="date"
                name="FECHA_ENTREGA"
                value={data.FECHA_ENTREGA}
                onChange={handleInputFormChange}
                error={errors.FECHA_ENTREGA}
                disabled={isSave ? true: false}
              />
            </Box>
            <Box sx={{ width: "100%" }}>
              <h3>Desde</h3>
              <Controls.InputComponent
                type="time"
                name="DESDE"
                value={data.DESDE}
                onChange={handleInputFormChange}
                error={errors.DESDE}
                disabled={isSave ? true: false}
              />
              <br />
              <h3>Hasta</h3>
              <Controls.InputComponent
                type="time"
                name="HASTA"
                value={data.HASTA}
                onChange={handleInputFormChange}
                error={errors.HASTA}
                disabled={isSave ? true: false}
              />
            </Box>
          </Stack>
        </Box>

     

        <Box>
        <Grid item xs={12}>
          <Stack direction="row" alignItems="center" spacing={1}>
            {ICON.INFO}
            <Typography
              variant="body1"
              component="span"
              className="css-font-blue"
            >
              Observaciones de Pedido
            </Typography>
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <Typography
            variant="body1"
            component="p"
            className="css-bg-celeste"
            onClick={() => !isSave && setModalObservaciones(true)}
            sx={{
              padding: "10px",
              textAlign: "center",
            }}
          >
            {data.OBSERVACION || "Sin Observaciones"}
          </Typography>
        </Grid>

          <Box>
            <Stack
              spacing={2}
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              {isSave ? (
                <>
                  <Button
                    variant="outlined"
                    onClick={() => setIsSave(false)}
                    disabled={data?.FLG_ENTREGADO || false}
                  >
                    <Stack direction="column" spacing={0}>
                      <span>{ICON.EDIT}</span>
                      <span>EDITAR</span>
                    </Stack>
                  </Button>

                  <Button
                    variant="outlined"
                    sx={{ background: "#070942", color: "#fff" }}
                    className="button-principal"
                    onClick={() => entregarPedido()}
                    disabled={data?.FLG_ENTREGADO || false}
                  >
                    <Stack direction="column" spacing={0}>
                      <span>{ICON.CHECK}</span>
                      <span>ENTREGAR</span>
                    </Stack>
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outlined" className="button-danger" onClick={toggleDrawer}>
                    <Stack direction="column" spacing={0}>
                      <span>{ICON.CLOSE}</span>
                      <span>Descartar</span>
                    </Stack>
                  </Button>

                  <Button
                    variant="outlined"
                    className="button-principal"
                    onClick={saveCliente}
                  >
                    <Stack direction="column" spacing={0}>
                      <span>{ICON.CHECK}</span>
                      <span>Guardar</span>
                    </Stack>
                  </Button>
                </>
              )}

              {openModalSave && (
                <ModalSavePedido
                  openModalSave={openModalSave}
                  setOpenModalSave={setOpenModalSave}
                />
              )}
            </Stack>
          </Box>
        </Box>
      </Stack>

      {openModalSearchCliente && (
        <ModalSearchCliente
          openModal={openModalSearchCliente}
          setOpenModal={setOpenModalSearchCliente}
          data={data}
          setData={setData}
        />
      )}

      {modalObservaciones && 
        <ModalObservacion 
          openModal={modalObservaciones}
          setOpenModal={setModalObservaciones} 
          dataCabecera={dataCabecera}
          data={data}
          setData={setData}
        />
      }
    </Grid>
  );
}

const ModalObservacion = ({
  openModal,
  setOpenModal,
  dataCabecera,
  data,
  setData
}) => {
  const {data: dataInitial, handleInputFormChange, resetForm} = useFormValidation({ OBSERVACION: data.OBSERVACION || ""}); // STATE DE INPUTS AL ESCRIBIR
  const {
    nameInputFocus,
    setNameInputFocus,
    handleInputTeclado,
    dataForm,
    setDataForm,
  } = useFormTeclado(dataInitial, true, {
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
    setData({ ...data, ...dataForm })
    resetForm()
    setOpenModal(false)
  }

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
            name="OBSERVACION"
            value={dataForm.OBSERVACION}
            onChange={handleInputFormChange}
            onClick={() => dataCabecera.ID_ESTADO !== 7 && handleInputTeclado("OBSERVACION")}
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

const ModalSavePedido = ({ openModalSave, setOpenModalSave }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModalSave}
      handleClose={() => setOpenModalSave(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <h3 style={{ textAlign: "center" }}>
          La información se ha guardado con éxitos, ya puedes ENVIAR tu PEDIDO
          DIFERIDO
        </h3>

        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="CONTINUAR"
              className={"button-secondary"}
              onClick={() => setOpenModalSave(false)}
            />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};

const ModalSearchCliente = ({ openModal, setOpenModal, setData, data, ModalSavePedido }) => {
  const dataInitial = { SEARCH: "" }
  const [openModalDireccion, setOpenModalDireccion] = useState(null);
  const [idCliente, setIdCliente] = useState(null);
  const {setLoader} = useContext(Context);
  const [clientes, setClientes] = useState([]);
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
    handleClickCard
  } = useFormTeclado(
    dataInitial, 
    true, 
    {
      name: "[data-cliente]",
      table: useRef(null)
    }
  )

  const searchClientes = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 326,
      params: { ...dataForm },
      fnOk: (resp) => {
        setClientes(resp.dataList);
        setLoader(false);
        resetNameInput();
      },
    });
  };

  const handleClickSelect = () => {
    if (!dataElementSelect) return;
    setOpenModal(false)
    let { NOMBRE, DIRECCION, ID_CLIENTE, TELEFONO } = dataElementSelect;
    setData({
      ...data,
      NOMBRE,
      DIRECCION,
      ID_CLIENTE,
      TELEFONO
    })
  }

  const openModalEditarCliente = (data) => {
    setOpenModalDireccion(true)
    setIdCliente(data.ID_CLIENTE)
  }

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={7}>
          <h2 style={{ textAlign: "center" }}>
            INGRESA NOMBRE O DNI DE CLIENTE
          </h2>
          <Controls.InputSearchComponent
            label="Ingrese el texto aquí"
            name="SEARCH"
            value={dataForm.SEARCH}
            icon={ICON.SEARCH}
            onClick={() => handleInputTeclado("SEARCH")}
            onClickIcon={searchClientes}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer
            sx={{ height: 180 }}
            ref={tableRef}
            className="scrollbar-box"
          >
            <Table>
              <TableBody>
                {clientes && clientes.length !== 0 ? (
                  clientes.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell
                        sx={{ padding: "10px 0", position: "relative" }}
                        onClick={() => handleClickCard(el)}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          className={dataElementSelect && dataElementSelect.ID_CLIENTE === el.ID_CLIENTE ? "card-azul" : ""}
                          alignItems="center"
                          spacing={3}
                          data-cliente={JSON.stringify(el)}
                          sx={{
                            padding: "10px 15px",
                            border: "solid 1px #ccc",
                            borderRadius: "5px",
                            position: "relative",
                            zIndex: "100",
                          }}
                        >
                          <Box>
                            <Box>{el.NOMBRE}</Box>
                          </Box>
                          <Stack direction="row" alignItems="center" spacing={3} className="elemento-no-afectado">
                            <Controls.ButtonComponent
                              icon={ICON.ADD}
                              title="EDITAR CLIENTE"
                              className="button-secondary"
                              onClick={() => openModalEditarCliente(el)}
                            />
                          </Stack>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell sx={{ padding: "15px 0", position: "relative" }}>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        spacing={3}
                        data-cliente
                        sx={{
                          padding: "5px 15px",
                          border: "solid 1px #ccc",
                          borderRadius: "5px",
                          position: "relative",
                          zIndex: "100",
                          background: "#FFF",
                        }}
                      >
                        <Box>
                          <Box>USUARIO NO ENCONTRADO</Box>
                        </Box>
                        <Stack direction="row" alignItems="center" spacing={3} className="elemento-no-afectado">
                          <Controls.ButtonComponent
                            icon={ICON.ADD}
                            title="AÑADIR CLIENTE"
                            className="button-secondary"
                            onClick={() => setOpenModalDireccion(true)}
                          />
                        </Stack>
                      </Stack>
                    </TableCell>
                  </TableRow>
                )}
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
              onClick={handleClickSelect}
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

      {openModalDireccion && (
        <ModalAñadirCliente
          openModal={openModalDireccion}
          setOpenModal={setOpenModalDireccion}
          idCliente={idCliente}
          setIdCliente={setIdCliente}
          searchClientes={searchClientes}
          setDataElementSelect={setDataElementSelect}
        />
      )}
    </Controls.ModalComponent>
  );
};

const ModalAñadirCliente = ({ openModal, setOpenModal, idCliente, setIdCliente, searchClientes, setDataElementSelect }) => {
  const { setLoader } = useContext(Context);
  const dataCliente = {
    DNI: "",
    NOMBRE: "",
    LIST_DIRECCION: [{ NOMBRE_DIRECCION: "", DIRECCION: "", DISTRITO: "", CIUDAD: "", ESTADO: true }],
    LIST_TELEFONO: [{ NOMBRE_TELEFONO: "", NUMERO_TELEFONO: "", ESTADO: true }],
  };
  const validate = (fieldValues = dataForm) => {
    let temp = { ...errors };
    if ("DNI" in fieldValues) {
      temp.DNI = fieldValues.DNI === "" ? "DNI de cliente es Requerido!" : "";
    }
    if ("NOMBRE" in fieldValues) {
      temp.NOMBRE =
        fieldValues.NOMBRE === "" ? "Nombre de cliente es Requerido!" : "";
    }

    setErrors({ ...temp });

    if (fieldValues === dataForm) {
      return Object.values(temp).every((x) => x === "");
    }
  };

  // const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  const { data, setData, errors, setErrors, handleInputFormChange, resetForm } = useFormValidation(dataCliente);
  const { nameInputFocus, setNameInputFocus, handleInputTeclado, dataForm, setDataForm } = useFormTeclado(data)

  const handleFormDirecciones = (e, index) => {
    const list = [...data.LIST_DIRECCION];
    const { name, value, checked, type } = e?.target;
    list[index][name] = type == "checkbox" || type == "radio" ? checked : value;
    setData({ ...dataForm, LIST_DIRECCION: list });
    
    if (type === "radio") {
      dataForm.LIST_DIRECCION.forEach(el => {
        el.ESTADO = false
      });
  
      list[index][name] = !list[index][name];
      setData({ ...dataForm, LIST_DIRECCION: list });
    }
  };

  const handleFormTelefonos = (e, index) => {
    const list = [...data.LIST_TELEFONO];
    const { name, value, checked, type } = e?.target;
    list[index][name] = type == "checkbox" || type == "radio" ? checked : value;
    setData({ ...dataForm, LIST_TELEFONO: list });

    if (type === "radio") {
      dataForm.LIST_TELEFONO.forEach(el => {
        el.ESTADO = false
      });
  
      list[index][name] = !list[index][name];
      setData({ ...dataForm, LIST_TELEFONO: list });
    }
  };

  const addInputDynamic = (arr, name) => {
    setData({
      ...dataForm,
      [arr]: [...dataForm[arr], { ...dataCliente[arr][0], ESTADO: false }],
    });
  };

  useEffect(() => {
    setDataForm(data)
  }, [data, setDataForm])

  //  --- PETICIONES

  const guardarDatosCliente = (e) => {
    e.preventDefault();
    if (idCliente) { // update
      if (validate()) {    
        setLoader(true)
        LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
          queryId: 419,
          params: { ...dataForm, ID_CLIENTE: idCliente },
          fnOk: (resp) => {
            setLoader(false);
            searchClientes()
            setOpenModal(false)
            setIdCliente(null)
            setDataElementSelect(null)
            if (resp.error) {
              let {type, title, message} = resp.error;
              return MessageUtil(type, title, message);
            }
            
            const message = resp?.message;
            MessageUtil("success", "En Hora buena!", message);
          },
        });
      }
    } else { // save
      if (validate()) {    
        setLoader(true)
        LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
          queryId: 334,
          params: { ...dataForm, ID_CLIENTE: idCliente  },
          fnOk: (resp) => {
            const message = resp?.message;
            setLoader(false)
            setOpenModal(false)
            searchClientes()
            setIdCliente(null)
            setDataElementSelect(null)
            MessageUtil("success", "En Hora buena!", message);
          },
        });
      }
    }
  }

  const getDataCliente = (idCliente) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
      queryId: 420,
      params: { id: idCliente },
      fnOk: (resp) => {
        let objData = {
          DNI: resp.dataObject?.NRO_IDENTIDAD,
          NOMBRE: resp.dataObject?.RAZON_SOCIAL,
          LIST_DIRECCION: JSON.parse(resp.dataObject?.LIST_DIRECCION || "[]"),
          LIST_TELEFONO: JSON.parse(resp.dataObject?.LIST_TELEFONO || "[]")
        }

        setData(objData)
        setDataForm(objData)
      },
    });
  }

  useEffect(() => {
    if (idCliente) getDataCliente(idCliente)
  }, [idCliente])

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => {setOpenModal(false); setIdCliente(null)}}
      maxWidth="lg"
    >
      <form onSubmit={guardarDatosCliente}>
        <Grid container spacing={2} direction="row" justifyContent="center">
          <Grid item xs={6}>
            <h2 style={{ textAlign: "center" }}>COMPLETA DATOS DE CLIENTE</h2>
          </Grid>

          <br />

          <Grid
            item
            xs={12}
            sx={{ height: 400, overflow: "auto" }}
            className="scrollbar-box"
          >

            <Grid container spacing={2} direction="column">
              <Grid item xs={12}>
                <Controls.InputComponent
                  name="DNI"
                  label="DNI DE CLIENTE"
                  onChange={handleInputFormChange}
                  onClick={() => handleInputTeclado("DNI")}
                  value={dataForm.DNI}
                  error={errors.DNI}
                  />
              </Grid>

              <Grid item xs={12}>
                <Controls.InputComponent
                  name="NOMBRE"
                  label="NOMBRE Y APELLIDOS"
                  onChange={handleInputFormChange}
                  onClick={() => handleInputTeclado("NOMBRE")}
                  value={dataForm.NOMBRE}
                  error={errors.NOMBRE}
                />
              </Grid>

              <Grid item xs={12}>
                  <RadioGroup
                    aria-labelledby="demo-radio-buttons-group-label"
                    defaultValue="valor0"
                    name="radioButtonDireccion"
                    value=""
                  >
                    <Grid container direction="column" spacing={2}>
                      {dataForm &&
                        dataForm.LIST_DIRECCION.map((el, index) => (
                          <React.Fragment key={index}>
                            <Grid item xs={12}>
                              <Stack direction="row" spacing={3}>
                                <Typography variant="h6" component="span">
                                  DIRECCIÓN {index + 1}
                                </Typography>
                                <Radio
                                  type="radio"
                                  name="ESTADO"
                                  checked={el.ESTADO}
                                  onClick={(e) => handleFormDirecciones(e, index) }
                                />
                              </Stack>
                            </Grid>
                            <Grid item xs={12}>
                              <Controls.InputComponent
                                required
                                name="NOMBRE_DIRECCION"
                                label="Nombre"
                                onChange={(e) => handleFormDirecciones(e, index)}
                                onClick={() => handleInputTeclado("NOMBRE_DIRECCION", index, "LIST_DIRECCION")}
                                value={el.NOMBRE_DIRECCION}
                              />
                            </Grid>
                            <Grid item xs={12}>
                              <Controls.InputComponent
                                required
                                name="DIRECCION"
                                label="Dirección"
                                onChange={(e) => handleFormDirecciones(e, index)}
                                onClick={() => handleInputTeclado("DIRECCION", index, "LIST_DIRECCION")}
                                value={el.DIRECCION}
                              />
                            </Grid>
                            <Grid item xs={12}>
                              <Controls.InputComponent
                                required
                                name="DISTRITO"
                                label="Distrito"
                                onChange={(e) => handleFormDirecciones(e, index)}
                                onClick={() => handleInputTeclado("DISTRITO", index, "LIST_DIRECCION")}
                                value={el.DISTRITO}
                              />
                            </Grid>
                            <Grid item xs={12}>
                              <Controls.InputComponent
                                required
                                name="CIUDAD"
                                label="Ciudad"
                                onChange={(e) => handleFormDirecciones(e, index)}
                                onClick={() => handleInputTeclado("CIUDAD", index, "LIST_DIRECCION")}
                                value={el.CIUDAD}
                              />
                            </Grid>
                        </React.Fragment>
                        ))}
                    </Grid>
                  </RadioGroup>

                  <br />
                  <Box sx={{ display: "flex", justifyContent: "center" }}>
                    <Controls.ButtonComponent
                      icon={ICON.ADD}
                      title="DIRECCIÓN"
                      className="button-secondary"
                      onClick={() => addInputDynamic("LIST_DIRECCION", "DIRECCION")}
                    />
                  </Box>
              </Grid>

              <Grid item xs={12}>
                <RadioGroup
                  aria-labelledby="demo-radio-buttons-group-label"
                  defaultValue="valor0"
                  name="radioButtonDireccion"
                >
                  <Grid container direction="column" spacing={2}>
                    {dataForm &&
                      dataForm.LIST_TELEFONO.map((el, index) => (
                        <React.Fragment key={index}>
                          <Grid item xs={12}>
                            <Stack direction="row" spacing={3}>
                              <Typography variant="h6" component="span">
                                TELÉFONO {index + 1}
                              </Typography>
                              <Radio
                                name="ESTADO"
                                type="radio"
                                checked={el.ESTADO}
                                onClick={(e) =>
                                  handleFormTelefonos(e, index)
                                }
                              />
                            </Stack>
                          </Grid>
                          <Grid item xs={12}>
                            <Controls.InputComponent
                              required
                              name="NOMBRE_TELEFONO"
                              label="Nombre"
                              onChange={(e) => handleFormTelefonos(e, index)}
                              value={el.NOMBRE_TELEFONO}
                              onClick={() =>
                                setNameInputFocus({
                                  input: "NOMBRE_TELEFONO",  
                                  index,
                                  list: "LIST_TELEFONO",
                                })
                              }
                            />
                          </Grid>
                          <Grid item xs={12}>
                            <Controls.InputComponent
                              required
                              name="NUMERO_TELEFONO"
                              label="Teléfono"
                              onChange={(e) => handleFormTelefonos(e, index)}
                              value={el.NUMERO_TELEFONO}
                              onClick={() =>
                                setNameInputFocus({
                                  input: "NUMERO_TELEFONO",  
                                  index,
                                  list: "LIST_TELEFONO",
                                })
                              }
                            />
                          </Grid>
                        </React.Fragment>
                      ))}
                  </Grid>
                </RadioGroup>

                <br />
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <Controls.ButtonComponent
                    icon={ICON.ADD}
                    title="TELEFONO"
                    className="button-secondary"
                    onClick={() => addInputDynamic("LIST_TELEFONO", "TELEFONO")}
                  />
                </Box>
              </Grid>
            </Grid>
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
                onClick={() => {setOpenModal(false); setIdCliente(null)}}
              />
              <Controls.ButtonComponent
                title={idCliente ? "ACTUALIZAR" : "CONFIRMAR"}
                type="submit"
                className={"button-principal"}
              />
            </Stack>
          </Grid>

      </Grid>
        </form>

      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={dataForm}
          setForm={setDataForm}
          validate={validate}
        />
      )}
    </Controls.ModalComponent>
  );
};
