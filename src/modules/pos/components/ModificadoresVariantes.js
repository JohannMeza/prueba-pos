import React, { useRef, useState, useContext, useEffect } from "react";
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
  Typography,
} from "@mui/material";
import { ICON } from "../../../framework/components/form/icons/Icons";
import Controls from "../../../framework/components/Controls";
import "./CategorySubcategory.css";
import TecladoAlfanumerico from "./TecladoAlfanumerico";
import { useFormTeclado } from "../../../hooks/useFormTeclado";
import { Context } from "../../../framework/layout/ContainerLayout";
import { LoadUtil } from "../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../EnvConstants";

export default function ModificadoresVariantes({
  productos,
  setProductos,
  productSelect,
  setProductSelect
}) {
  const [form] = useState({ SEARCH_CATEGORY: "" });
  const [openModal, setOpenModal] = useState(null);
  const {setLoader} = useContext(Context);
  const [modificadores, setModificadores] = useState(productSelect.MODIFICADORES || []);
  const [variantes, setVariantes] = useState([]);

  const [modificadorSelect, setModificadorSelect] = useState(null);
  const [listModificadoresSelect, setListModificadoresSelect] = useState([]);

  const getModificadores = () => {
    if (!productSelect.MODIFICADORES) {
      setLoader(true);
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
        queryId: 346,
        EndRow: 0,
        StartRow: 0,
        params: { ID_PRODUCTO: productSelect.ID_PRODUCTO },
        fnOk: (resp) => {
          setLoader(false);
          setModificadores(resp.dataList);
        },
      });
    } else {
      setModificadores(productSelect.MODIFICADORES);
    }
  };

  const getVariantes = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 347,
      EndRow: 0,
      StartRow: 0,
      params: { ID_MODIFICADOR: modificadorSelect.ID_MODIFICADOR },
      fnOk: (resp) => {
        setLoader(false);
        setVariantes(resp.dataList);
      },
    });
  };

  const guardarModificadores = (cant) => {
    // let indice = productos.findIndex((el) => el.ID_PRODUCTO === productSelect.ID_PRODUCTO);
    // console.log(productSelect)
    
    productos[productSelect.index].MODIFICADORES = modificadores
    productos[productSelect.index].CANT = cant
    const arr = [...productos]
    setProductos(arr)
  };
  
  useEffect(() => {
    getModificadores();
    setModificadorSelect(null)
  }, [productSelect]);

  useEffect(() => {
    if (modificadorSelect) {
      getVariantes();
    }
  }, [modificadorSelect]);

  return (
    <Grid item xs={6}>
      <Paper sx={{ display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          <Box>
            <Controls.InputSearchComponent
              label="Ingresa Texto de Búsqueda"
              name="SEARCH"
              value={form.SEARCH}
              icon={ICON.SEARCH}
              onClick={() => setOpenModal(true)}
            />
          </Box>
        </React.Fragment>

        {modificadorSelect ? (
          <VariantesComponent
            variantes={variantes}
            setModificadorSelect={setModificadorSelect}
            modificadorSelect={modificadorSelect}
            listModificadoresSelect={listModificadoresSelect}
            setListModificadoresSelect={setListModificadoresSelect}
            modificadores={modificadores}
          />
        ) : (
          <ModificadoresComponent
            modificadores={modificadores}
            modificadorSelect={modificadorSelect}
            setModificadorSelect={setModificadorSelect}
            listModificadoresSelect={listModificadoresSelect}
            guardarModificadores={guardarModificadores}
            productSelect={productSelect}
            setProductSelect={setProductSelect}
            productos={productos}
          />
        )}
      </Paper>

      {openModal && (
        <ModalSearchProduct
          openModal={openModal}
          setOpenModal={setOpenModal}
          productos={productos}
          setProductos={setProductos}
        />
      )}
    </Grid>
  );
}

const ModalSearchProduct = ({
  openModal,
  setOpenModal,
  productos,
  setProductos,
}) => {
  const [form, setForm] = useState({ SEARCH: "" }); // STATE DE INPUTS AL ESCRIBIR
  const { setLoader } = useContext(Context);
  const [listData, setListData] = useState([]);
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
    name: "[data-products]",
    table: useRef(null),
  });

  const searchList = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 345,
      EndRow: 0,
      StartRow: 0,
      params: { ...dataForm, ID_SUB_CATEGORIA: "0" },
      fnOk: (resp) => {
        setLoader(false);
        setListData(resp.dataList);
      },
    });
  };

  const handleClickSelect = () => {
    setProductos([...productos, dataElementSelect]);

    setOpenModal(false);
  };

  useEffect(() => {
    searchList();
  }, []);

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>INGRESA PRODUCTO A BUSCAR</h2>
          <Controls.InputSearchComponent
            label="Ingresa el texto aquí"
            name="SEARCH"
            value={dataForm.SEARCH}
            icon={ICON.SEARCH}
            onClick={() => handleInputTeclado("SEARCH")}
            onClickIcon={searchList}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer
            ref={tableRef}
            sx={{ height: 190 }}
            className="scrollbar-box"
          >
            <Table>
              <TableBody>
                {listData &&
                  listData.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell
                        sx={{ padding: "10px", position: "relative" }}
                        onClick={() => {
                          setDataElementSelect(el);
                          if (
                            document.querySelector(`[data-products][style]`)
                          ) {
                            document
                              .querySelector(`[data-products][style]`)
                              .removeAttribute("style");
                          }
                        }}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          data-products={JSON.stringify(el)}
                          className={
                            dataElementSelect && dataElementSelect === el
                              ? "card-azul"
                              : ""
                          }
                          sx={{
                            padding: "10px 15px",
                            border: "solid 1px #ccc",
                            borderRadius: "5px",
                            position: "relative",
                            zIndex: "100",
                          }}
                        >
                          <span>{el.NOMBRE}</span>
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
    </Controls.ModalComponent>
  );
};

const ModificadoresComponent = ({
  modificadores,
  setModificadorSelect,
  listModificadoresSelect,
  guardarModificadores,
  productSelect,
  setProductSelect,
}) => {
  const styleButton = {
    width: "40px",
    height: "40px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    "&:active": {
      transform: "scale(1.2)",
    },
  };
  const [cantProduct, setCantProduct] = useState(0) 

  const handleClickModificador = (el) => {
    setModificadorSelect(el);
  };

  const cantOperation = (value, isOperation) => {
    if (cantProduct <= 1 && !isOperation) return
    let cant = null;

    if (value) {
      cant = parseInt(cantProduct) + value
      setCantProduct(cant)
    }
    
    let longString = cant.toString().length;
    let result = longString === 1 ? `0${cant.toString()}` : cant.toString();
    setCantProduct(result || "01");
  }

  useEffect(() => {
    setCantProduct(productSelect.CANT || 1)
  }, [productSelect.CANT])

  return (
    <Box sx={{ height: "79vh", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <Stack direction="row" sx={{ flexWrap: "wrap" }}>
        {modificadores &&
          modificadores.map((el, index) => (
            <Box
              className={
                listModificadoresSelect[`${el.ID_MODIFICADOR}`] && 
                listModificadoresSelect[`${el.ID_MODIFICADOR}`].length > 0
                  ? "styleBox card-azul"
                  : "styleBox styleBoxGrupo"
              }
              key={index}
              onClick={() => handleClickModificador(el)}
            >
              {el.NOMBRE_MODIFI}
            </Box>
          ))}
      </Stack>

      <Box>
      {modificadores && productSelect && (
        <Grid container>
          <Grid item xs={12}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Stack
                direction="row"
                alignItems="center"
                sx={{
                  height: "40px",
                  boxShadow: "0 4px 4px 0 #00000035",
                }}
              >
                <Box
                  className="css-bg-celeste"
                  sx={styleButton}
                  onClick={() => cantOperation(-1, false)}
                >
                  {ICON.MINUS}
                </Box>
                <Box sx={styleButton}>{cantProduct}</Box>
                <Box
                  className="css-bg-celeste"
                  sx={styleButton}
                  onClick={() => cantOperation(1, true)}
                >
                  {ICON.ADD}
                </Box>
              </Stack>

              <Box>
                <Typography
                  variant="body2"
                  component="div"
                  className="css-bg-celeste"
                  sx={{
                    width: "100%",
                    borderRadius: "10px",
                    padding: "10px",
                  }}
                >
                  {productSelect.NOMBRE} {modificadores.map((el, index) => 
                    <span key={index}>
                      <br />{el.NOMBRE_MODIFI} - {el.VARIANTES && el.VARIANTES.map((el, index) => <span key={index}>{el.NOMBRE}, </span>)}
                    </span>
                  )}
                </Typography>
              </Box>
            </Stack>
          </Grid>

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
              sx={{
                padding: "10px",
                textAlign: "center",
              }}
            >
              Estas Observaciones no debe alterar la receta
            </Typography>
          </Grid>
        </Grid>
      )}
      <br />
      <Stack direction="row" spacing={2} justifyContent="center">
        <Button variant="outlined" className="button-danger" onClick={() => setProductSelect(null)}>
          <Stack direction="column" spacing={0}>
            <span>{ICON.CLOSE}</span>
            <span>Descartar</span>
          </Stack>
        </Button>

        <Button
          variant="outlined"
          className="button-principal"
          onClick={() => guardarModificadores(cantProduct)}
        >
          <Stack direction="column" spacing={0}>
            <span>{ICON.CHECK}</span>
            <span>Guardar</span>
          </Stack>
        </Button>
      </Stack>
      </Box>
    </Box>
  );
};

const VariantesComponent = ({
  variantes,
  modificadorSelect,
  setModificadorSelect,
  listModificadoresSelect,
  setListModificadoresSelect,
  modificadores,
}) => {
  const styleButton = {
    width: "40px",
    height: "40px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    "&:active": {
      transform: "scale(1.2)",
    },
  };

  const [varianteSelect, setVarianteSelect] = useState(null);
  const [listVarianteSelect, setListVariantesSelect] = useState(
    listModificadoresSelect[`${modificadorSelect.ID_MODIFICADOR}`] || []
  );
  const [cantidadIngresada, setCantidadIngresada] = useState(0);
  const [showCant, setShowCant] = useState("00");
  const [cantidad, setCantidad] = useState([]);

  let listVariantes = [];

  const sumValues = (obj) => Object.values(obj).reduce((a, b) => a + b) || 0;

  const handleAddVariante = () => {
    if (modificadorSelect.NUMERO_VARIANTES <= listVarianteSelect.length) return;

    setListVariantesSelect([...listVarianteSelect, varianteSelect]);
  };

  const handleLessVariante = () => {
    if (listVarianteSelect.length <= 0) return;
    const arrVariantesRestantes = listVarianteSelect.filter(
      (el) => varianteSelect.ID_VARIANTE !== el.ID_VARIANTE
    );
    const arrVariantesQuitar = listVarianteSelect.filter(
      (el) => varianteSelect.ID_VARIANTE === el.ID_VARIANTE
    );
    arrVariantesQuitar.splice(0, 1);

    setListVariantesSelect([...arrVariantesRestantes, ...arrVariantesQuitar]);
  };

  const sumarDuplicados = () => {
    listVariantes = Array.from(listVarianteSelect, (el) => el.ID_VARIANTE);
    let cant = listVariantes.reduce(
      (prev, cur) => ((prev[cur] = prev[cur] + 1 || 1), prev),
      {}
    );
    setCantidad(cant);
  };

  const returnCantidad = () => {
    if (cantidad && varianteSelect) {
      let result = cantidad[`${varianteSelect.ID_VARIANTE}`];
      if (result) {
        let longString = result.toString().length;
        result = longString === 1 ? `0${result.toString()}` : result.toString();
        setShowCant(result || "00");
      } else {
        setShowCant("00");
      }
    }
  };

  const handleClickListo = () => {
    setListModificadoresSelect({
      ...listModificadoresSelect,
      [modificadorSelect.ID_MODIFICADOR]: listVarianteSelect,
    });

    let hash = {};
    let arrVariantesUnique = listVarianteSelect.filter(el => hash[el.ID_VARIANTE] ? false : hash[el.ID_VARIANTE] = true);
    let indice = modificadores.findIndex((el) => el.ID_MODIFICADOR === modificadorSelect.ID_MODIFICADOR);
    
    modificadores[indice].VARIANTES = arrVariantesUnique;
    modificadores[indice].CANTIDAD = cantidad;
    modificadores[indice].CANT_INGRESADA = Object.entries(cantidad).length !== 0 ? sumValues(cantidad) : 0;
    setModificadorSelect(null);
  };

  const requiereIngresoCant = (el) => {
    setVarianteSelect(el)
    if (!el.INGRESO_CANT) {
      for (let value in listVarianteSelect) {

        // console.log(el, listVarianteSelect, cantidad)
        console.log(value)
      }
      
      // handleAddVariante()
    } 
  }

  useEffect(() => {
    setCantidadIngresada(listVarianteSelect.length);
    sumarDuplicados();
  }, [listVarianteSelect]);

  useEffect(() => {
    returnCantidad();
  }, [cantidad]);

  useEffect(() => {
    sumarDuplicados();
    returnCantidad();
  }, [varianteSelect]);

  useEffect(() => {
    setVarianteSelect(
      listModificadoresSelect[`${modificadorSelect.ID_MODIFICADOR}`]
        ? listModificadoresSelect[`${modificadorSelect.ID_MODIFICADOR}`][0]
        : null
    );
  }, []);

  return (
    <Box sx={{ height: "79vh", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <Box>
        <Typography
          variant="body1"
          component="p"
          className="css-bg-celeste"
          sx={{
            padding: "10px",
            textAlign: "center",
          }}
        >
          {modificadorSelect.NOMBRE_MODIFI}
        </Typography>

        <Typography variant="body1" component="p">
          Selecciona Variantes
        </Typography>

        <Stack direction="row" sx={{ flexWrap: "wrap" }}>
          {variantes &&
            variantes.map((el, index) => (
              <Box
                className={
                  varianteSelect && varianteSelect.ID_VARIANTE === el.ID_VARIANTE
                    ? "styleBox card-azul"
                    : "styleBox styleBoxGrupo"
                }
                key={index}
                onClick={() => requiereIngresoCant(el)}
              >
                {el.NOMBRE}
              </Box>
            ))}
        </Stack>
      </Box>

      <Box>
        {varianteSelect && (
          <Grid container>
            {varianteSelect.INGRESO_CANT && 
              <Grid item xs={12}>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Typography
                    variant="body2"
                    component="p"
                    className="css-bg-celeste"
                    sx={{
                      borderRadius: "10px",
                      padding: "10px",
                    }}
                  >
                    ¿Cuántos Incluímos en la receta?
                  </Typography>

                  <Stack
                    direction="row"
                    alignItems="center"
                    sx={{
                      height: "40px",
                      boxShadow: "0 4px 4px 0 #00000035",
                    }}
                  >
                    <Box
                      className="css-bg-celeste"
                      sx={styleButton}
                      onClick={handleLessVariante}
                    >
                      {ICON.MINUS}
                    </Box>
                    <Box sx={styleButton}>{showCant}</Box>
                    <Box
                      className="css-bg-celeste"
                      sx={styleButton}
                      onClick={handleAddVariante}
                    >
                      {ICON.ADD}
                    </Box>
                  </Stack>
                </Stack>
              </Grid>
            }

            <Grid item xs={12}>
              <Typography
                variant="subtitle2"
                component="b"
                className="css-font-blue"
              >
                Ingresados ({cantidadIngresada}) de{" "}
                {modificadorSelect.NUMERO_VARIANTES}
              </Typography>
            </Grid>
          </Grid>
        )}
        <br />

        <Stack
          spacing={2}
          direction="row"
          justifyContent="center"
          alignItems="center"
        >
          <Controls.ButtonComponent
            title="VOLVER"
            icon={ICON.BACK}
            className={"button-secondary"}
            onClick={() => setModificadorSelect(null)}
          />
          {varianteSelect && (
            <Controls.ButtonComponent
              title="LISTO"
              icon={ICON.CHECK}
              className={"button-principal"}
              onClick={handleClickListo}
            />
          )}
        </Stack>
      </Box>
    </Box>
  );
};
