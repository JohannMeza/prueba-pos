import React, { memo, useRef, useEffect, useState, useContext } from "react";
import {
  Box,
  Grid,
  Paper,
  Stack,
  TableContainer,
  Table,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  Typography,
  Button,
} from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TomaPedidoAnulado from "../../components/TomaPedidoAnulado";
import ModificadoresVariantes from "../../components/ModificadoresVariantes";
import FooterComponent from "../admin/FooterComponent";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import { useHistory } from "react-router";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { MessageUtil } from "../../../../util/MessageUtil";
import { EnvConstants } from "../../../../EnvConstants";
import { Context } from "../../../../framework/layout/ContainerLayout";
import { useParams } from "react-router-dom";
import Controls from "../../../../framework/components/Controls";
import TecladoAlfanumerico from "../../components/TecladoAlfanumerico";
import { useFormTeclado } from "../../../../hooks/useFormTeclado";
import { useFormValidation } from "../../../../hooks/useFormValidation";
import TecladoNumerico from "../../components/TecladoNumerico";
import { frontPath } from "../../../../constants/path";
import { ComponentsUtil } from "../../../../util/ComponentsUtil";

export const PedidoAnuladoPage = memo(() => {
  const [productos, setProductos] = useState([]);
  const [productSelect, setProductSelect] = useState(null);
  const [dataCabecera, setDataCabecera] = useState({});
  const { push } = useHistory();
  const { setLoader } = useContext(Context);
  const { id } = useParams();
  const [precioPedido, setPrecioPedido] = useState({ SUBTOTAL: 0, TOTAL: 0 });
  const [isSend, setIsSend] = useState(null);

  // VARIABLES DE COMBO
  const [comboSelect, setComboSelect] = useState(null);
  const [isGrupoSelect, setIsGrupoSelect] = useState(null);
  const [comboProductSelect, setComboProductSelect] = useState(null);
  const [listProductsSelect, setListProductsSelect] = useState([]);
  const [listModificadores, setListModificadores] = useState([]);
  const [listVariantes, setListVariantes] = useState([]);
  const [todosProductos, setTodosProductos] = useState([])
  const [precioCombo, setPrecioCombo] = useState({ TOTAL_COMBO: 0, TOTAL_ORDEN: 0 });
  const [cantidadProductsCombo, setCantidadProductsCombo] = useState([])
  const estacion = JSON.parse(localStorage.getItem("Estacion") || '{}')

  const [modificadorSelect, setModificadorSelect] = useState(null);

  const toggleDrawer = () => push(frontPath.DELIVERY_ADMIN);

  const headerBar = (
    <Stack
      spacing={2}
      justifyContent="center"
      alignItems="center"
      direction="row"
    >
      <Box
        sx={{
          width: "58px",
          height: "40px",
          borderRadius: "10px",
          textAlign: "center",
          alignItems: "center",
          pt: 1,
          backgroundColor: "white",
          color: "#00011F",
        }}
        onClick={toggleDrawer}
      >
        {" "}
        {ICON.BACK}{" "}
      </Box>
      <Box sx={{ textTransform: "uppercase" }}>
        {dataCabecera.NOMBRE_CANAL_VENTA}
      </Box>
    </Stack>
  );

    const calcularPreciosOrden = (arrProducts = listProductsSelect) => {
    let arrPrecio = Array.from(arrProducts, el => el.TOTAL)
    let precioTotal = arrPrecio.length !== 0 && arrPrecio.reduce((accumulator, curr) => accumulator + curr);
    setPrecioCombo({
      TOTAL_COMBO: precioTotal,
      TOTAL_ORDEN: precioTotal + productSelect.TOTAL
    })
  }

  const agregarModificadores = (productosAñadidos = productos) => {
    try {
      if (productosAñadidos.length !== 0) {
        let arrProducts = productosAñadidos;
        arrProducts.forEach(product => {
          if (product.MODIFICADORES_ADD && product.PRODUCTO_VENTA === "Descarga por Receta") {
            product.MODIFICADORES = JSON.parse(product.MODIFICADORES_ADD)
            
            product.MODIFICADORES.forEach(modificador => {
              modificador.VARIANTES = JSON.parse(modificador.VARIANTES);
            })
          };
          if (product.MODIFICADORES_ADD && product.PRODUCTO_VENTA === "Combo") {
            product.COMBOS_ADD = typeof product.COMBOS_ADD === "string" ? JSON.parse(product.COMBOS_ADD) : product.COMBOS_ADD
            product.COMBOS_ADD.forEach(producto_combo => {
              if (product.MODIFICADORES_ADD) {
                producto_combo.MODIFICADORES = typeof producto_combo.MODIFICADORES === "string" ? JSON.parse(producto_combo.MODIFICADORES) : producto_combo.MODIFICADORES
                producto_combo.MODIFICADORES && producto_combo.MODIFICADORES.forEach(modificador => {
                  modificador.VARIANTES = typeof modificador.VARIANTES === "string" ? JSON.parse(modificador.VARIANTES) || [] : modificador.VARIANTES

                  producto_combo.MODIFICADORES_ADD.forEach(modificador_add => {
                    if (modificador.ID_MODIFICADOR === modificador_add.ID_MODIFICADOR) {
                      modificador.VARIANTES_SELECT = JSON.parse(modificador_add.VARIANTES) || [];     
                      modificador.VARIANTES.forEach(variante_all => {
                        JSON.parse(modificador_add.VARIANTES || '[]').forEach(variante_add => {
                          if (variante_all.ID_VARIANTE === variante_add.ID_VARIANTE) {
                            variante_all = variante_add
                          }
                        })
                      })
                    }
                  })
                })
              };
            })
          };
        })   
        setProductos([...arrProducts]) 

      }
      
    } catch (error) {
      console.log(error)
    }
  }
  const getDataCabecera = () => {
    if (!estacion.ID_ESTACION || typeof estacion === "string") return alert("No hay estacion")

    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 351,
      params: { ID_PEDIDO: id },
      fnOk: (resp) => {
        let idTienda = estacion.ID_TIENDA;
        setDataCabecera({ ...resp.dataObject, ID_TIENDA: idTienda });
        setPrecioPedido(JSON.parse(resp.dataObject.TOTAL_PEDIDO)[0] || []);
        getProductos(resp.dataObject.ID_CANAL_VENTA, idTienda);
        delete dataCabecera.PRODUCTOS;
        setLoader(false);
      },
    });
  };

  const getProductos = (idCanalVenta = dataCabecera.ID_CANAL_VENTA, idTienda = dataCabecera.ID_TIENDA) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 369,
      params: { ID_PEDIDO: id, ID_CANAL_VENTA: idCanalVenta, ID_TIENDA: idTienda },
      fnOk: (resp) => {
        setProductos(resp.dataList || []);
        setIsSend(
          Array.from(resp.dataList, (el) => el.FLG_ENVIADO === true).includes(
            false
          )
            ? false
            : true
        );
        agregarModificadores(resp.dataList)
        setLoader(false);
      },
    });
  };


  // LOGICA DEL COMBO
  const salirCombo = () => {
    setComboSelect(false);
    setComboProductSelect(null);
    setListProductsSelect([]);
    setIsGrupoSelect(false);
    setModificadorSelect(null);
    setProductSelect(null);
    setPrecioCombo({ TOTAL_COMBO: 0, TOTAL_ORDEN: 0 })
  };
  
  const guardarCombo = () => {
    salirCombo()
  }

  const cambiarProducto = (el, index) => {
    setComboProductSelect({ ...el, index });
    setListProductsSelect(JSON.parse(JSON.stringify(listProductsSelect)))
    if (el && el.MODIFICABLE && el.TIPO_PRODUCTO_VENTA !== "Combo") {
      setIsGrupoSelect(true);
      if (el.TIPO_PRODUCTO_VENTA === "Decarga por Receta") {
        if (el.MODIFICADORES && typeof el.MODIFICADORES !== "string") {
          setListModificadores(el.MODIFICADORES || []);
        } else {
          let arrModifi = typeof el.MODIFICADORES === "string" ? JSON.parse(el.MODIFICADORES) : el.MODIFICADORES || []
          let arrModifiWithSin = [...arrModifi]
          setListModificadores(arrModifiWithSin);
        }
      } else {
        setListModificadores((typeof el.MODIFICADORES === "string" ? JSON.parse(el.MODIFICADORES) : el.MODIFICADORES) || []);
      }

    } else {
      setIsGrupoSelect(false);
    }
  };

  useEffect(() => {
    if (comboProductSelect && comboProductSelect.MODIFICADORES_ADD) {
      
      let modificadoresGuardados = JSON.parse(JSON.stringify(comboProductSelect.MODIFICADORES_ADD));
      comboProductSelect.MODIFICADORES && comboProductSelect.MODIFICADORES.forEach(modificador_db => {
        modificadoresGuardados.forEach(modificador_save => {
          if (modificador_db.ID_MODIFICADOR === modificador_save.ID_MODIFICADOR) {
            let cantidadVariantes = {};
            JSON.parse(modificador_save.VARIANTES || '[]').forEach(variante => cantidadVariantes[variante.ID_VARIANTE] = variante.CANTIDAD)
            modificador_db.CANTIDAD = cantidadVariantes
          }
        })
      })
    }
  }, [comboProductSelect]);

  useEffect(() => {
    
    getDataCabecera();
  }, []);

  useEffect(() => {
    if (!productSelect) return
    setPrecioCombo({
      ...precioCombo,
      TOTAL_ORDEN: productSelect.TOTAL
    })
    
  }, [productSelect]);

  useEffect(() => {
    if (productSelect && productSelect.ID_TIPO_PRODUCTO_VENTA === 4 && typeof productSelect.CONFIGURACION_VENTA === "string") {
      const arrConfigVenta = JSON.parse(productSelect.CONFIGURACION_VENTA)
      let arrProductos = Array.from(arrConfigVenta.map(element => element), el => el.CONFIGURACION_COMBO)
      let arrSoloProductos = [];
      arrProductos.forEach(element => (element) && element.forEach(el => arrSoloProductos.push(el)))
      setTodosProductos(arrSoloProductos)
    }
  }, [productSelect]);

  return (
    <IndexLayout
      footerBar={<FooterComponent idPedido={dataCabecera.ID_PEDIDO} />}
      headerBar={headerBar}
    >
      <Grid container spacing={1} sx={{ height: "85vh" }}>
        {comboSelect ? (
          <TomaPedidoCombo
            listProductsSelect={listProductsSelect}
            setListProductsSelect={setListProductsSelect}
            productSelect={productSelect}
            setProductSelect={setProductSelect}
            comboProductSelect={comboProductSelect}
            setComboProductSelect={setComboProductSelect}
            salirCombo={salirCombo}
            cambiarProducto={cambiarProducto}
            guardarCombo={guardarCombo}
            precioCombo={precioCombo}
            cantidadProductsCombo={cantidadProductsCombo}
            calcularPreciosOrden={calcularPreciosOrden}
          />
        ) : (
          <TomaPedidoAnulado
            productos={productos}
            setProductos={setProductos}
            // --- PRODUCTO SELECCIONADO
            productSelect={productSelect}
            setProductSelect={setProductSelect}
            // --- PRODUCTO SELECCIONADO
            // --- COMBO SELECCIONADO
            comboSelect={comboSelect}
            setComboSelect={setComboSelect}
            // --- COMBO SELECCIONADO
            dataCabecera={dataCabecera}
            precioPedido={precioPedido}
            isSend={isSend}
            setListProductsSelect={setListProductsSelect}
          />
        )}

        {comboSelect ? (
          // PRODUCTO CON COMBO
          <>
            {isGrupoSelect ? (
              <ComboModifiVariComponent
                comboProductSelect={comboProductSelect}
                setComboProductSelect={setComboProductSelect}
                listModificadores={listModificadores}
                setListModificadores={setListModificadores}
                listVariantes={listVariantes}
                modificadorSelect={modificadorSelect}
                setModificadorSelect={setModificadorSelect}
                setIsGrupoSelect={setIsGrupoSelect}
                listProductsSelect={listProductsSelect}
                setListProductsSelect={setListProductsSelect}
                dataCabecera={dataCabecera}
                todosProductos={todosProductos}
              />
            ) : (
              <></>
            )}
          </>
        ) : (
          // PRODUCTO CON DESCARGA O SIN DESCARGAR
          <>
            {productSelect ? (
              <ModificadoresVariantes
                productos={productos}
                setProductos={setProductos}
                productSelect={productSelect}
                setProductSelect={setProductSelect}
                dataCabecera={dataCabecera}
              />
            ) : (
              <></>
            )}
          </>
        )}
      </Grid>
    </IndexLayout>
  );
});

const ComboComponent = ({
  productSelect,
  comboProductSelect,
  setComboProductSelect,
  setListProductsSelect,
  listProductsSelect,
  agregarComboModificadores,
  dataCabecera,
  agregarProductos,
  todosProductos
}) => {
  const [grupoProduct, setGrupoProduct] = useState(
    productSelect.CONFIGURACION_VENTA
      ? JSON.parse(productSelect.CONFIGURACION_VENTA)
      : []
  );
  const [productsGrupo, setProductsGrupo] = useState([]);
  const [openModal, setOpenModal] = useState(null)

  const grupoSelect = (group) => {
    setProductsGrupo(group);
  };

  return (
    <Grid item xs={6}>
      <Paper sx={{ display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          <Box>
            <Controls.InputSearchComponent
              label="Ingresa Texto de Búsqueda"
              name="SEARCH_CATEGORY"
              icon={ICON.SEARCH}
              onClick={() => setOpenModal(true)}
            />
          </Box>
          {/* CATEGORIA */}
          <Box>
            <Box className="box-content-grupo-combo">
              {grupoProduct.map((el, index) => (
                <Box
                  className={"styleBox styleBoxGrupo"}
                  key={index}
                  onClick={() => grupoSelect(el)}
                >
                  {el.NOMBRE_GRUPO}
                </Box>
              ))}
            </Box>
          </Box>
          <hr style={{ width: "100%" }} />
          {/* PRODUCTOS */}
          <Box>
            <Box className="box-content-productos-combo">
              {productsGrupo.CONFIGURACION_COMBO && productsGrupo.CONFIGURACION_COMBO.map((el, index) => (
                <Box
                  className="styleBox styleBoxSubGrupo"
                  key={index}
                  onClick={() => agregarProductos({
                    ...el, 
                    MAXIMO_PRODUCTOS: productsGrupo.MAXIMO_PRODUCTOS, 
                    MINIMO_PRODUCTOS: productsGrupo.MINIMO_PRODUCTOS
                  })}
                >
                  {el.NOMBRE}
                </Box>
              ))}
            </Box>
          </Box>
        </React.Fragment>
      </Paper>
    </Grid>
  );
};

const TomaPedidoCombo = ({
  listProductsSelect,
  setListProductsSelect,
  productSelect,
  setProductSelect,
  comboProductSelect,
  setComboProductSelect,
  salirCombo,
  cambiarProducto,
  guardarCombo,
  precioCombo,
  validarIngresoCantidad,
  calcularCantidadProductos,
  cantidadProductsCombo,
  calcularPreciosOrden
}) => {
  const [modalObservaciones, setModalObservaciones] = useState(false);
  const [openTeclado, setOpenTeclado] = useState(false);
  const [nameInputNumeric, setNameInputNumeric] = useState('');
  const [form, setForm] = useState({ cantidad: 0 }); 

  const addQuantity = () => {
    setOpenTeclado(true);
    setNameInputNumeric("cantidad")
  }

  useEffect(() => {
    if (form.cantidad === 0 || form.cantidad === '0') return
    
    if (validarIngresoCantidad(comboProductSelect, form.cantidad, listProductsSelect)) {
      let newCant = form.cantidad;
  
      const productsAddQuantity = listProductsSelect.map((product, index) => {
        if(index === comboProductSelect.index) 
          return { ...product, CANT: newCant, TOTAL: newCant * product.SUB_TOTAL }
         else 
          return { ...product }
      })
  
      let objComboSelect = { ...comboProductSelect, CANT: newCant }
  
      setListProductsSelect(JSON.parse(JSON.stringify(productsAddQuantity)));
      setComboProductSelect(JSON.parse(JSON.stringify(objComboSelect)))
      calcularCantidadProductos(JSON.parse(JSON.stringify(productsAddQuantity)))
      calcularPreciosOrden(JSON.parse(JSON.stringify(productsAddQuantity)))
      setForm({ cantidad: 0, desagrupar: 0})
    } else {
      setForm({ cantidad: 0 })
    }
  }, [form.cantidad]); 

  return (
    <Grid item xs={6}>
      <Paper sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <React.Fragment>
          <Stack direction="column" sx={{ height: "100%" }}>
            <Box
              sx={{ display: "block css-bg-celeste" }}
              className="css-bg-celeste"
            >
              <Typography
                variant="subtitle1"
                component="div"
                sx={{ padding: "0 15px", textAlign: "center" }}
              >
                {productSelect.NOMBRE}
              </Typography>
            </Box>

            <Controls.ButtonComponent
              icon={productSelect.OBSERVACION ? ICON.ASSIGNMENT : ICON.ADD}
              title={productSelect.OBSERVACION ? "OBSERVACIÓN" : "AÑADIR OBSERVACIÓN"}
              className={productSelect.OBSERVACION ? "button-secondary" : "button-blue"}
              onClick={() => setModalObservaciones(true)}
            />

            <TableContainer
              sx={{ height: "100%", maxHeight: 450 }}
              className="scrollbar-box"
            >
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ padding: "5px 16px", width: "20px" }}>
                      Cant.
                    </TableCell>
                    <TableCell sx={{ padding: "5px 16px", width: "160px" }}>
                      Productos
                    </TableCell>
                    <TableCell sx={{ padding: "5px 16px" }}>Subtotal</TableCell>
                    <TableCell sx={{ padding: "5px 16px" }}>Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {listProductsSelect && listProductsSelect.length > 0 ? (
                    listProductsSelect.map((el, index) => (
                      <React.Fragment key={index}>
                        <TableRow onClick={() => cambiarProducto(el, index)}>
                          <TableCell sx={{ padding: "5px 16px" }}>
                            <span
                              style={{
                                background: "#EBECFF",
                                padding: "8px 10px",
                                borderRadius: "5px",
                              }}
                            >
                              {(el.CANT) || "1"}
                            </span>
                          </TableCell>
                          <TableCell sx={{ padding: "5px 16px", width: "120px" }}>
                            {el.NOMBRE}
                            {(el.MODIFICADORES && typeof el.MODIFICADORES !== "string") &&
                              el.MODIFICADORES.map((modificador, index) => (
                                <React.Fragment key={index}>
                                  <span key={index}>
                                    {modificador.VARIANTES_SELECT &&
                                      modificador.VARIANTES_SELECT.map((variante, index) => (
                                        <React.Fragment key={index}>
                                          <br />
                                          <span>{modificador.NOMBRE_MODIFI} {variante.NOMBRE} {modificador.CANTIDAD instanceof Object ? modificador.CANTIDAD[variante.ID_VARIANTE] : modificador.CANTIDAD} <span style={{ color: "#00930f" }}>+S/{ComponentsUtil.formatMoney(variante.PRECIO ? ((modificador.CANTIDAD instanceof Object ? modificador.CANTIDAD[variante.ID_VARIANTE] : modificador.CANTIDAD) * variante.PRECIO) : 0)}</span></span>
                                        </React.Fragment>
                                      ))}
                                  </span>
                                </React.Fragment>
                              ))}
                            <Typography variant="subtitle2" component="div" sx={{ display: "flex", gap: "3px", alignItems: "center" }} className="css-font-blue-light">{el.OBSERVACION && ICON.INFO}{el.OBSERVACION}</Typography>
                          </TableCell>
                          <TableCell sx={{ padding: "5px 16px" }}>
                            S/{ComponentsUtil.formatMoney(el.SUB_TOTAL) || 0}
                          </TableCell>
                          <TableCell sx={{ padding: "5px 16px" }}>
                            <Stack direction="row" spacing={2} alignItems="center">
                              <span>S/{ComponentsUtil.formatMoney(el.TOTAL) || ComponentsUtil.formatMoney(el.PRECIO_BASE) || 0}</span>
                              {
                                el.ELIMINABLE &&
                                <Controls.ButtonIconComponent
                                  icon={ICON.DELETE}
                                  title="Eliminar"
                                />
                              }
                            </Stack>
                          </TableCell>
                        </TableRow>
                      </React.Fragment>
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

            <Stack direction="column">
              <Typography
                variant="h6"
                component="div"
                style={{ textAlign: "right", margin: "0px", paddingRight: 3 }}
              >
                Unidades Ingresadas ({cantidadProductsCombo}) de ({productSelect.MAXIMO_UNIDADES_COMBO})
              </Typography>
              <Typography
                variant="h6"
                component="div"
                style={{ textAlign: "right", margin: "0px", paddingRight: 3 }}
                className="css-bg-stock css-font-blue"
              >
                TOTAL COMBO: S/{ComponentsUtil.formatMoney(precioCombo.TOTAL_COMBO)}
              </Typography>
              <Typography
                variant="h6"
                component="div"
                style={{ textAlign: "right", margin: "0px", paddingRight: 3 }}
              >
                TOTAL ORDEN: S/{ComponentsUtil.formatMoney(precioCombo.TOTAL_ORDEN)}
              </Typography>
            </Stack>
          </Stack>

          <Stack
            spacing={2}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="VOLVER"
              icon={ICON.BACK}
              className={"button-secondary"}
              onClick={salirCombo}
            />
            <Controls.ButtonComponent
              title="LISTO"
              icon={ICON.CHECK}
              className={"button-principal"}
              onClick={guardarCombo}
            />
          </Stack>
        </React.Fragment>
      </Paper>

      {openTeclado &&
      <TecladoNumerico 
        openModalTecladoNumerico={openTeclado}
        setOpenModalTecladoNumerico={setOpenTeclado}
        formNumeric={form}
        setFormNumeric={setForm}
        nameInputNumeric={nameInputNumeric}
        setNameInputNumeric={setNameInputNumeric}
      />}

      {modalObservaciones && 
        <ModalObservacion 
          openModal={modalObservaciones}
          setOpenModal={setModalObservaciones} 
          productSelect={productSelect}
          setProductSelect={setProductSelect}
        />
      }
    </Grid>
  );
};


const ModalObservacion = ({
  openModal,
  setOpenModal,
  productSelect,
  setProductSelect,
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
    setProductSelect({...productSelect, ...dataForm })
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
              onClick={() => {
                setOpenModal(false)
                resetForm()
              }}
            />
            <Controls.ButtonComponent
              title="CONFIRMAR"
              className={"button-principal"}
            />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};

const ComboModifiVariComponent = ({
  comboProductSelect,
  setComboProductSelect,
  listModificadores,
  setListModificadores,
  listVariantes,
  handleClickModificador,
  modificadorSelect,
  setModificadorSelect,
  setIsGrupoSelect,
  listProductsSelect,
  setListProductsSelect,
  agregarProductos,
  dataCabecera,
  todosProductos,
}) => {
  const [form] = useState({ SEARCH_CATEGORY: "" });
  const [listVariantesSelect, setListVariantesSelect] = useState(
    modificadorSelect ? modificadorSelect.ALL_VARIANTES || [] : []
  );
  const [varianteSelect, setVarianteSelect] = useState(null);
  const [cantidad, setCantidad] = useState(
    modificadorSelect ? modificadorSelect.CANTIDAD || [] : []
  );
  const [cantidadIngresada, setCantidadIngresada] = useState(0);
  const [cantProduct, setCantProduct] = useState(comboProductSelect.CANT || "1") 

  const [openModal, setOpenModal] = useState(null)
  const [config, setConfig] = useState({ 
    sqlQuery: null,
    params: {}
  })
  const handleClickModal = (values) => {
    setConfig(values)
  }

  const returnIdBoton = (el = varianteSelect) => el.ID_VARIANTE || el.ID_PRODUCTO;
  const sumValues = (obj) => Object.values(obj).reduce((a, b) => a + b) || 0;

  const agregarVariante = () => {
    if (modificadorSelect.NUMERO_VARIANTES <= listVariantesSelect.length)
      return;
    setListVariantesSelect([...listVariantesSelect, varianteSelect]);
  };

  const quitarVariante = () => {
    if (listVariantesSelect.length <= 0) return;
    const arrVariantesRestantes = listVariantesSelect.filter(
      (el) => returnIdBoton() !== returnIdBoton(el)
    );
    const arrVariantesQuitar = listVariantesSelect.filter(
      (el) => returnIdBoton() === returnIdBoton(el)
    );
    arrVariantesQuitar.splice(0, 1);
    setListVariantesSelect([...arrVariantesRestantes, ...arrVariantesQuitar]);
  };

  const sumarDuplicados = () => {
    listVariantes = Array.from(listVariantesSelect, (el) => returnIdBoton(el));
    let cant = listVariantes.reduce(
      (prev, cur) => ((prev[cur] = prev[cur] + 1 || 1), prev),
      {}
    );
    setCantidad(cant);
  };

  const requiereIngresoCant = () => {
    if (varianteSelect && varianteSelect.INGRESO_CANT === 0) {
      if (
        listVariantesSelect.findIndex(
          (el) => returnIdBoton(el) === returnIdBoton()
        ) === -1
      ) {
        agregarVariante();
      } else {
        let arrVariantes = listVariantesSelect.filter(
          (el) => returnIdBoton(el) !== returnIdBoton()
        );
        setListVariantesSelect(arrVariantes);
      }
    }
  };

  // ACCIONES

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

  const guardarVariantes = () => {
    let hash = {};
    let arrVariantesUnique = listVariantesSelect.filter((el) =>
      hash[returnIdBoton(el)] ? false : (hash[returnIdBoton(el)] = true)
    );
    let indice = listModificadores.findIndex(
      (el) => el.ID_MODIFICADOR === modificadorSelect.ID_MODIFICADOR
    );

    let objModificador = listModificadores[indice];
    objModificador.VARIANTES_SELECT = arrVariantesUnique;
    objModificador.ALL_VARIANTES = listVariantesSelect;
    objModificador.CANTIDAD = cantidad;
    objModificador.CANT_INGRESADA = Object.entries(cantidad).length !== 0 ? sumValues(cantidad) : 0;

    listModificadores[indice] = JSON.parse(JSON.stringify(objModificador));
    setVarianteSelect(null);
    setModificadorSelect(null);
  };

  const guardarModificadores = () => {
    if (!listModificadores) return
    let indice = comboProductSelect.index;
    let subtotal = 0;

    listModificadores &&
    listModificadores.forEach((modificador) => {
      modificador.VARIANTES_SELECT && modificador.VARIANTES_SELECT.forEach((variante) => {
          subtotal += (variante.PRECIO * modificador.CANTIDAD[variante.ID_VARIANTE])
        });
      });


    listProductsSelect[indice].MODIFICADORES = JSON.parse(JSON.stringify(listModificadores));
    listProductsSelect[indice].OBSERVACION = comboProductSelect.OBSERVACION;
    listProductsSelect[indice].CANT = cantProduct;
    listProductsSelect[indice].SUB_TOTAL = subtotal
    listProductsSelect[indice].TOTAL = parseInt(cantProduct) * subtotal
    setListProductsSelect([...listProductsSelect])
  };

  const descartarModificador = () => {
    setIsGrupoSelect(false);
  };

  const volverVariante = () => {
    setModificadorSelect(null);
    setListVariantesSelect([]);
    setVarianteSelect(null);
    setCantidad([]);
    setCantidadIngresada(0);
  };

  useEffect(() => {
    if (modificadorSelect) {
      setCantidadIngresada(listVariantesSelect.length);
      sumarDuplicados();
    }
  }, [listVariantesSelect]);

  useEffect(() => {
    if (modificadorSelect) {
      requiereIngresoCant();
      sumarDuplicados();
    }
  }, [varianteSelect]);

  useEffect(() => {
    if (modificadorSelect) {
      setCantidad(modificadorSelect.CANTIDAD);
      setListVariantesSelect(modificadorSelect.ALL_VARIANTES || []);
    }
  }, [modificadorSelect]);

  useEffect(() => {
    setCantProduct(comboProductSelect.CANT || "1")
  }, [comboProductSelect.CANT]);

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
              onClick={() => {
                setOpenModal(true)
                handleClickModal({ 
                  sqlQuery: 345, 
                  params: { ID_SUB_CATEGORIA: 0 },
                  select: null,
                  type: "producto"
                })
              }}
            />
          </Box>
        </React.Fragment>

        {modificadorSelect ? (
          <></>
        ) : (
          <ModificadoresComponent
            comboProductSelect={comboProductSelect}
            setComboProductSelect={setComboProductSelect}
            listModificadores={listModificadores}
            handleClickModificador={handleClickModificador}
            descartarModificador={descartarModificador}
            guardarModificadores={guardarModificadores}
            cantOperation={cantOperation}
            cantProduct={cantProduct}
          />
        )}
      </Paper>
    </Grid>
  );
};

const ModificadoresComponent = ({
  comboProductSelect,
  setComboProductSelect,
  listModificadores,
  handleClickModificador,
  descartarModificador,
  guardarModificadores,
  cantOperation,
  cantProduct,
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

  const [modalObservaciones, setModalObservaciones] = useState(false);
  
  return (
    <Box
      sx={{
        height: "79vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Stack direction="row" sx={{ flexWrap: "wrap" }}>
        {listModificadores.map((el, index) => (
          <Box
            key={index}
            className={
              el.VARIANTES_SELECT && el.VARIANTES_SELECT.length > 0
                ? "styleBox card-azul"
                : "styleBox styleBoxGrupo"
            }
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
                <Box className="css-bg-celeste" sx={styleButton} onClick={() => cantOperation(-1, false)}>
                  {ICON.MINUS}
                </Box>
                <Box sx={styleButton}>{cantProduct}</Box>
                <Box className="css-bg-celeste" sx={styleButton} onClick={() => cantOperation(1, true)}>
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
                  {comboProductSelect.NOMBRE}{" "}
                  {listModificadores.map((modificador, index) => (
                    <span key={index}>
                      <br />
                      {modificador.VARIANTES_SELECT &&
                        modificador.VARIANTES_SELECT.map((el, index) => (
                          <span key={index}>
                            {modificador.NOMBRE_MODIFI} {el.NOMBRE},{" "}
                          </span>
                        ))}
                    </span>
                  ))}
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
              onClick={() => setModalObservaciones(true)}
              sx={{
                padding: "10px",
                textAlign: "center",
              }}
            >
              {comboProductSelect.OBSERVACION || "Sin Observaciones"}
            </Typography>
          </Grid>
        </Grid>
        <br />
        <Stack direction="row" spacing={2} justifyContent="center">
          <Button
            variant="outlined"
            className="button-danger"
            onClick={descartarModificador}
          >
            <Stack direction="column" spacing={0}>
              <span>{ICON.CLOSE}</span>
              <span>Descartar</span>
            </Stack>
          </Button>

          <Button
            variant="outlined"
            className="button-principal"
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
          productSelect={comboProductSelect}
          setProductSelect={setComboProductSelect}
        />
      }
    </Box>
  );
};
