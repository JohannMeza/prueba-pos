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
import { MessageUtil } from "../../../util/MessageUtil";
import { InputUnstyled } from "@mui/base";
import { useFormValidation } from "../../../hooks/useFormValidation";

export default function ModificadoresVariantes({
  productos,
  setProductos,
  productSelect,
  setProductSelect,
  guardarProducto,
  actualizarProducto,
  dataCabecera,
}) {
  const [form] = useState({ SEARCH_CATEGORY: "" });
  const [openModal, setOpenModal] = useState(null);
  const {setLoader} = useContext(Context);
  const [modificadores, setModificadores] = useState(productSelect.MODIFICADORES || []);
  const [variantes, setVariantes] = useState([]);
  const [modificadorSelect, setModificadorSelect] = useState(null);

  // ### REQUESTS
  const getModificadores = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 346,
      EndRow: 0,
      StartRow: 0,
      params: { ID_PRODUCTO: productSelect.ID_PRODUCTO },
      fnOk: (resp) => {
        if (resp.dataList && productSelect.ID_TIPO_PRODUCTO_VENTA === 3) {
          setModificadores([...resp.dataList]);
        } else {
          setModificadores(resp.dataList);
        }
        setLoader(false);
      },
      fnError: (err) => {
        console.log(err)
      }
    });
  };

  const getProductosSin = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 356,
      params: { 
        ID_CANAL_VENTA: dataCabecera.ID_CANAL_VENTA,
        ID_PRODUCTO: productSelect.ID_PRODUCTO,
        ID_TIENDA: dataCabecera.ID_TIENDA
      },
      fnOk: (resp) => {
        setVariantes(resp.dataList);
        setLoader(false);
      },
    });
  }

  const getVariantes = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 347,
      EndRow: 0,
      StartRow: 0,
        params: { ID_MODIFICADOR: modificadorSelect.ID_MODIFICADOR, ID_TIENDA: dataCabecera.ID_TIENDA, ID_PRODUCTO: productSelect.ID_PRODUCTO },
      fnOk: (resp) => {
        setLoader(false);
        setVariantes(resp.dataList);
      },
    });
  };

  /**
   * 
   * @param {*} cant 
   * cant: cantidad de productos
   * @returns Agrega productos al componente TomaPedidos
   */

  const guardarModificadores = (cant) => {
    let isVariantesObligatorias = modificadores && modificadores.find(el => (el.VARIANTES_OBLIGATORIAS) && (!el.VARIANTES || el.VARIANTES.length === 0))
    if (isVariantesObligatorias) return MessageUtil("warning", "Recuerda", `${isVariantesObligatorias.NOMBRE_MODIFI} tiene variantes obligatorias`)
    let precio_variantes = 0

    modificadores && modificadores.forEach((modificador) => { // calcular el precio de todas las variantes
      modificador.VARIANTES && modificador.VARIANTES.forEach((variante) => {
        if (variante.ID_VARIANTE) {
          precio_variantes += variante.PRECIO
        }
      });
    });
    
    productos[productSelect.index].PRECIO_VARIANTES = precio_variantes
    productos[productSelect.index].MODIFICADORES = modificadores
    productos[productSelect.index].CANT = cant
    productos[productSelect.index].OBSERVACION = productSelect.OBSERVACION
    actualizarProducto()
  };

  /**
   * Al detectar cambio en el producto seleccionado (click en el producto)
   * vuelve a llamar a getModificadores y vuelve a renderizar modificadores
   * y el setModificadorSelect para cuando la pantalla de 
   * variantes se encuentra activa vuelva a la pantalla de modificadores
   */
  
  useEffect(() => {
    getModificadores();
    setModificadorSelect(null)
  }, [productSelect.index]);
  
  useEffect(() => {
    if (productSelect.MODIFICADORES_ADD) {
      let modificadoresGuardados = JSON.parse(productSelect.MODIFICADORES_ADD);
      modificadores && modificadores.forEach(modificador_db => {
        modificadoresGuardados.forEach(modificador_save => {
          if (modificador_db.ID_MODIFICADOR === modificador_save.ID_MODIFICADOR) {
            let cantidadVariantes = {};
            modificador_db.VARIANTES = JSON.parse(modificador_save.VARIANTES);
            JSON.parse(modificador_save.VARIANTES).forEach(variante => cantidadVariantes[variante.ID_VARIANTE] = variante.CANTIDAD)
            modificador_db.CANTIDAD = cantidadVariantes
          }
        })
      })

    }
  }, [modificadores]);

  /**
   * Este efecto se activa cuando un modificador es seleecionado 
   * llamando al request de variantes, la condicional es cuando se selecciona
   * un producto no salga error al activar el componente de variantes
   */

  useEffect(() => {
    if (modificadorSelect) {
      if (modificadorSelect.INCRE_DISM === "1") getProductosSin(); // DISMINUYE
      if (modificadorSelect.INCRE_DISM === "2") getVariantes(); // AUNMENTA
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
              onClick={() => dataCabecera.ID_ESTADO !== 7 && setOpenModal(true)}
            />
          </Box>
        </React.Fragment>

        {modificadorSelect ? (
          <VariantesComponent
            variantes={variantes}
            modificadorSelect={modificadorSelect}
            setModificadorSelect={setModificadorSelect}
            modificadores={modificadores}
            setModificadores={setModificadores}
          />
        ) : (
          <ModificadoresComponent
            modificadores={modificadores}
            setModificadorSelect={setModificadorSelect}
            guardarModificadores={guardarModificadores}
            productSelect={productSelect}
            setProductSelect={setProductSelect}
            getProductosSin={getProductosSin}
            actualizarProducto={actualizarProducto}
            dataCabecera={dataCabecera}
          />
        )}
      </Paper>

      {openModal && (
        <ModalSearchProduct
          openModal={openModal}
          setOpenModal={setOpenModal}
          productos={productos}
          setProductos={setProductos}
          guardarProducto={guardarProducto}
          dataCabecera={dataCabecera}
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
  guardarProducto,
  dataCabecera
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
    handleClickCard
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
      params: { ...dataForm, ID_SUB_CATEGORIA: "0", ID_CANAL_VENTA: dataCabecera.ID_CANAL_VENTA, ID_TIENDA: dataCabecera.ID_TIENDA },
      fnOk: (resp) => {
        setLoader(false);
        setListData(resp.dataList);
        resetNameInput()
      },
    });
  };

  const handleClickSelect = () => {
    if (!dataElementSelect) return;
    setProductos([...productos, dataElementSelect]);
    guardarProducto(dataElementSelect)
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
        <Grid item xs={7}>
          <Typography variant="subtitle1" sx={{ textAlign: "center" }} component="div">INGRESA PRODUCTO A BUSCAR</Typography>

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
            sx={{ height: 280 }}
            className="scrollbar-box"
          >
            <Table>
              <TableBody>
                {listData &&
                  listData.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell
                        sx={{ padding: "2PX", position: "relative" }}
                        onClick={() => handleClickCard(el)}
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
  guardarModificadores,
  productSelect,
  setProductSelect,
  getProductosSin,
  actualizarProducto,
  dataCabecera,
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
  const [cantProduct, setCantProduct] = useState(productSelect.CANTIDAD) 
  const [modalObservaciones, setModalObservaciones] = useState(false);
  /**
   * 
   * @param {*} value 
   * recibe el valor a operar 1 o -1
   * @param {*} isOperation 
   * es un boolean para que cuando la operacion
   * se resta y llegue a la cantidad minima no 
   * se reste de más llegando a 0
   * @returns 
   */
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

  /**
   * Este efffect se activa cuando detecta un cambio de la cantidad 
   * al cambiar de un componente a otro (modificador o variante)
   * y no inicie de 0 sino de lo que ya tiene guardado
   */

  useEffect(() => {
    setCantProduct(productSelect.CANTIDAD || "01")
  }, [productSelect])
  return (
    <Box sx={{ height: "79vh", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <Stack direction="row" sx={{ flexWrap: "wrap" }}>
        {modificadores &&
          (typeof modificadores === "string" ? JSON.parse(modificadores) : modificadores).map((el, index) => (
            <Box
            // productSelect.modificadores && productSelect.modificadores.find(product => product.ID_MODIFICADOR === el.ID_MODIFICADOR)
              className={
                el.VARIANTES &&
                el.VARIANTES.length > 0
                  ? "styleBox card-azul"
                  : "styleBox styleBoxGrupo"
              }
              key={index}
              onClick={() => {
                if (dataCabecera.ID_ESTADO !== 7 ) {
                  setProductSelect({...productSelect, CANTIDAD: cantProduct })
                  setModificadorSelect(el)
                }

              }}
            >
              {el.NOMBRE_MODIFI}
            </Box>
          ))}
      </Stack>

      <Box>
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

                <Typography
                  variant="body2"
                  component="div"
                  className="css-bg-celeste"
                  sx={{
                    width: "100%",
                    minHeight: "40px",
                    borderRadius: "10px",
                    padding: "10px",
                  }}
                >
                  {productSelect && productSelect.NOMBRE} 
                  {(modificadores && productSelect) && 
                    (typeof modificadores === "string" ? JSON.parse(modificadores) : modificadores).map((modificador, index) => 
                      <span key={index}>
                        {modificador.VARIANTES && modificador.VARIANTES.map((el, index) => <span key={index} style={{ display: "block" }}>{modificador.NOMBRE_MODIFI} {el.NOMBRE} {el?.CANTIDAD || modificador?.CANTIDAD[el?.ID_VARIANTE]}</span>)}
                      </span>
                    )
                  }

                </Typography>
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
                onClick={() => setModalObservaciones(true)}
                sx={{
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                {productSelect.OBSERVACION || "Sin Observaciones"}
              </Typography>
            </Grid>
          </Grid>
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
            onClick={() => dataCabecera.ID_ESTADO !== 7 && guardarModificadores(parseInt(cantProduct))}
            // onClick={() => actualizarProducto(productSelect, parseInt(cantProduct))}
          >
            <Stack direction="column" spacing={0}>
              <span>{ICON.CHECK}</span>
              <span>Guardar</span>
            </Stack>
          </Button>
        </Stack>
      </Box>

      {modalObservaciones && 
        <ModalObservacion 
          openModal={modalObservaciones}
          setOpenModal={setModalObservaciones} 
          productSelect={productSelect}
          setProductSelect={setProductSelect}
          modificadores={modificadores}
          dataCabecera={dataCabecera}
          cantProduct={cantProduct}
        />
      }
    </Box>
  );
};

const ModalObservacion = ({
  openModal,
  setOpenModal,
  productSelect,
  setProductSelect,
  modificadores,
  dataCabecera,
  cantProduct
}) => {
  const {data, handleInputFormChange, resetForm} = useFormValidation({ OBSERVACION: productSelect.OBSERVACION || ""}); // STATE DE INPUTS AL ESCRIBIR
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
    setProductSelect({...productSelect, ...dataForm, CANTIDAD: cantProduct })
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
            placeholder="Ingresa aquí alguna observación para la Orden"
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

/**
 * 
 * @param {TIPO} 
 * VARIANTES || PRODUCTO 
 * este componente toma tanto de variantes o
 * de productos depende del boton de la botonera 
 * que se escoja
 * @returns 
 */

const VariantesComponent = ({
  variantes,
  modificadorSelect,
  setModificadorSelect,
  modificadores,
  setModificadores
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
  const [listVarianteSelect, setListVariantesSelect] = useState(modificadorSelect.ALL_VARIANTES || []);
  const [cantidadIngresada, setCantidadIngresada] = useState(0);
  const [showCant, setShowCant] = useState("00");
  const [cantidad, setCantidad] = useState(modificadorSelect.CANTIDAD || []);
  let listVariantes = [];

  /**
   * 
   * @param {obj} variante 
   * returna el ID variante o el ID producto
   * depende de lo seleccionado en la botonera 
   * @returns ID
   */
  
  const returnIdBoton = (el = varianteSelect) => el.ID_VARIANTE || el.ID_PRODUCTO;

  /**
   * 
   * @param {*} obj 
   * obj: recibe un objeto a la que suma todas sus propiedades
   * @returns 
   * suma total de sus propiedades
   */

  const sumValues = (obj) => Object.values(obj).reduce((a, b) => a + b) || 0;

  /**
   * 
   * @returns esta funcion expresada agrega una nueva variantes a la lista de variantes
   * que se han seleccionado
   */

  const handleAddVariante = () => {
    if (modificadorSelect.NUMERO_VARIANTES <= listVarianteSelect.length) return;
    setListVariantesSelect([...listVarianteSelect, varianteSelect]);
  };

  /**
   * 
   * @returns esta funcion expresada quita una variante de la lista de variante seleccionadas
   */

  const handleLessVariante = () => {
    if (listVarianteSelect.length <= 0) return;
    const arrVariantesRestantes = listVarianteSelect.filter(
      (el) => returnIdBoton() !== returnIdBoton(el)
    );
    const arrVariantesQuitar = listVarianteSelect.filter(
      (el) => returnIdBoton() === returnIdBoton(el)
    );
    arrVariantesQuitar.splice(0, 1);    

    setListVariantesSelect([...arrVariantesRestantes, ...arrVariantesQuitar]);
  };

  /**
   * 
   * @returns esta funcion expresada retorna la 
   * cantidad de variantes seleccionados sumandolos si son iguales
   */

  const sumarDuplicados = () => {    
    listVariantes = Array.from(listVarianteSelect, (el) => returnIdBoton(el));
    let cant = listVariantes.reduce((prev, cur) => ((prev[cur] = prev[cur] + 1 || 1), prev),{});
    setCantidad(cant);
  };

    /**
   * 
   * @returns esta funciona agrega un cero si el digito es de longitud 1
   * si es cero agregado dos ceros
   */

  const returnCantidad = () => {
    if (cantidad && varianteSelect) {
      let result = cantidad[`${returnIdBoton()}`];
      if (result) {
        let longString = result.toString().length;
        result = longString === 1 ? `0${result.toString()}` : result.toString();
        setShowCant(result || "00");
      } else {
        setShowCant("00");
      }
    }
  };

  /**
   * Al pulsar el boton de listo llama esta funcion donde guarda
   * VARIANTES:           las variantes unicas seleccionadas, 
   * CANTIDAD:            La cantidad de variantes separados por el ID variante
   * ALL_VARIANTES:       Todas las variantes sin importar si son iguales
   * CANTIDAD_INGRESADA:  la cantidad de variantes ingresadas
   */

  const handleClickListo = () => {
    let hash = {};
    let arrVariantesUnique = listVarianteSelect.filter(el => hash[returnIdBoton(el)] ? false : hash[returnIdBoton(el)] = true);
    let indice = modificadores.findIndex((el) => el.ID_MODIFICADOR === modificadorSelect.ID_MODIFICADOR);
    arrVariantesUnique?.forEach(el => el.CANTIDAD = cantidad[el.ID_VARIANTE])
    modificadores[indice].VARIANTES = arrVariantesUnique;
    modificadores[indice].CANTIDAD = cantidad;
    modificadores[indice].ALL_VARIANTES = listVarianteSelect;
    modificadores[indice].CANT_INGRESADA = Object.entries(cantidad).length !== 0 ? sumValues(cantidad) : 0;

    limpiarStateSalir()
    setCantidad(null)
  };

  /**
   * Esta funcion valida si la variante require un ingreso de cantidad
   * IF = true:   se activa el boton de agregar y quitar variante
   * IF = FALSE:  Solo permite agregar una variante
   */

  const requiereIngresoCant = () => {
    if (varianteSelect && !varianteSelect.INGRESO_CANT) {
      if (listVarianteSelect.findIndex(el => returnIdBoton(el) === returnIdBoton()) === -1) {
        handleAddVariante()
      } else {
        let arrVariantes = listVarianteSelect.filter(el => returnIdBoton(el) !== returnIdBoton())
        setListVariantesSelect(arrVariantes)
      }
    } 
  }

  /**
   * Limpia el state de los modifidores select y variantes
   */

  const limpiarStateSalir = () => {
    setModificadorSelect(null) 
    setVarianteSelect(null) 
  }

  useEffect(() => {
    if (modificadorSelect.ALL_VARIANTES) return
    let arrVariantes = []
    
    modificadorSelect.VARIANTES && modificadorSelect.VARIANTES.forEach(el => {
      let i = 0;
      while (i < el.CANTIDAD) {
        arrVariantes.push(el)
        i++
      }
    })
    setListVariantesSelect(arrVariantes)
  }, [])

  /**
   * Al detectar un cambio de las variantes selecionadas
   * se calcula cantidad de variantes y suma las variantes que 
   * se repiten
   */

  useEffect(() => {
    setCantidadIngresada(listVarianteSelect.length);
    sumarDuplicados();
  }, [listVarianteSelect]);

  /**
   * Al detectar un cambio en la cantidad 
   * llama a la funcion validar si la longitud es de 1
   * o si es cero o si sobrepasa de 10
   */

  useEffect(() => {
    returnCantidad();
  }, [cantidad]);

  /**
   * Al moverme de una variante seleccionada a otra para que muestre
   * la cantidad de la variante selecionda como tambien 
   * si es una variante que require ingreso automaticamente lo suma
   * sin la necesidad de agregar con los botones de + o -
   */

  useEffect(() => {
    sumarDuplicados();
    returnCantidad();
    requiereIngresoCant()
  }, [varianteSelect]);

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
                  cantidad && cantidad[returnIdBoton(el)]
                    ? "styleBox card-azul"
                    : "styleBox styleBoxGrupo"
                }
                key={index}
                onClick={() => setVarianteSelect({...el})}
              >
                {el.NOMBRE}
              </Box>
            ))}
        </Stack>
      </Box>

      <Box>
        <Grid container>
          {varianteSelect && varianteSelect.INGRESO_CANT && 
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
        <br />

        <Stack
          spacing={2}
          direction="row"
          justifyContent="center"
          alignItems="center"
        >
          <Button 
            variant="outlined" 
            onClick={handleClickListo}
            >
              <Stack direction="column" spacing={0}>
                <span>{ICON.BACK}</span>
                <span>VOLVER</span>
              </Stack>
            </Button>
          {varianteSelect && (
            <Button 
            variant="outlined" 
            onClick={handleClickListo}
            className="button-principal"
            >
              <Stack direction="column" spacing={0}>
                <span>{ICON.CHECK}</span>
                <span>LISTO</span>
              </Stack>
            </Button>
          )}
        </Stack>
      </Box>
    </Box>
  );
};
