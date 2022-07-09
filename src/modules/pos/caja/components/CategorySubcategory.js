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
  Typography,
} from "@mui/material";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import Controls from "../../../../framework/components/Controls";
import "./CategorySubcategory.css";
import TecladoAlfanumerico from "../../components/TecladoAlfanumerico";
import { useFormTeclado } from "../../../../hooks/useFormTeclado";
import { Context } from "../../../../framework/layout/ContainerLayout";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../../EnvConstants";

export default function CategorySubcategory({ productos, setProductos, guardarProducto, dataCabecera }) {
  const [form, setForm] = useState({ SEARCH_CATEGORY: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  const [openModal, setOpenModal] = useState(null)
  const [openModalBusquedaProduct, setOpenModalBusquedaProduct] = useState(null);
  const { setLoader } = useContext(Context);

  const [listCategoria, setListCategoria] = useState([])
  const [idCategoriaSelect, setIdCategoriaSelect] = useState(null)
  
  const [listSubCategoria, setListSubCategoria] = useState([])
  const [idSubCategoriaSelect, setIdSubCategoriaSelect] = useState(null)

  const [listProductos, setListProductos] = useState([])
  const [idProducto, setIdProducto] = useState(null)


  // ### LOGICA DEL MODAL DE BUSQUEDA
  const [config, setConfig] = useState({ 
    sqlQuery: null,
    params: {}
  })

  const handleClickModal = (values) => {
    setConfig(values)
  }

  // ### PETICIONES 
  const getCategories = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 343,
      params: {},
      fnOk: (resp) => {
        setLoader(false);
        setListCategoria(resp.dataList)
      },
    });
  }

  const getSubCategorias = (idCategoria, startRow = 9) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 344,
      EndRow: 0,
      StartRow: startRow,
      params: { ID_CATEGORIA: idCategoria },
      fnOk: (resp) => {
        setLoader(false);
        setListSubCategoria(resp.dataList || [])
        setListProductos([])        
        setIdProducto(null)
      },
    });
  }

  const getProductos = (idSubCategoria, startRow = 14) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 345,
      EndRow: 0,
      StartRow: startRow,
      params: { ID_SUB_CATEGORIA: idSubCategoria, ID_CANAL_VENTA: dataCabecera.ID_CANAL_VENTA },
      fnOk: (resp) => {
        console.log(resp)
        setLoader(false);
        setListProductos(resp.dataList || [])
      },
    });
  }
  
  useEffect(() => {
    getCategories()
  }, [])

  useEffect(() => {
    setIdSubCategoriaSelect(null)
    getSubCategorias(idCategoriaSelect, 9)
  }, [idCategoriaSelect])

  useEffect(() => {
    getProductos(idSubCategoriaSelect, 14)
  }, [idSubCategoriaSelect])
  
  return (
    <Grid item xs={6}>
      <Paper sx={{ display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          <Box>
            <Controls.InputSearchComponent
              label="Ingresa Texto de Búsqueda"
              name="SEARCH_CATEGORY"
              value={form.SEARCH_CATEGORY}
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
          {/* CATEGORIA */}
          <Box>
            <Box className="box-content-categorias-caja">
              { 
                listCategoria && listCategoria.map((el, index) => 
                  <Box 
                  className={el.ID_CATEGORIA === idCategoriaSelect ? "styleBoxCaja card-azul" : "styleBoxCaja styleBoxGrupoCaja" }
                  key={index}
                  onClick={() => setIdCategoriaSelect(el.ID_CATEGORIA)}
                  >
                    {el.DESCRIPCION_CORTA}
                  </Box>    
                ) 
              }
            </Box>
          </Box>
          <hr style={{ width: "100%" }} />
          {/* SUBCATEGORIA */}
          <Box>
            <Box className="box-content-subcategorias-caja">
              {
                listSubCategoria && listSubCategoria.map((el, index) => 
                  <Box 
                  className={el.ID_SUB_CATEGORIA === idSubCategoriaSelect ? "styleBoxCaja card-celeste" : "styleBoxCaja styleBoxSubGrupoCaja" }
                  key={index}
                  onClick={() => setIdSubCategoriaSelect(el.ID_SUB_CATEGORIA)}
                  data-id={`${el.BOTON}`}
                  data-column={`${
                    el.BOTON % 6 === 0
                    ? "1/2"
                    : el.BOTON > 0 && el.BOTON <= 5
                      ? parseInt(el.BOTON)+"/"+parseInt(el.BOTON + 1)
                      : parseInt(el.BOTON - 5)+"/"+parseInt(el.BOTON + 1 - 5)
                  }`}
                  data-row={`${
                    el.BOTON >= 6 && el.BOTON <= 8
                    ? "2/3" 
                    : el.BOTON >= 9 && el.BOTON < 15 
                      ? "3/4"
                      : "1/2"
                  }`}
                  sx={{
                    gridColumn: `${
                      el.BOTON % 6 === 0
                      ? "1/2"
                      : el.BOTON > 0 && el.BOTON <= 5
                        ? parseInt(el.BOTON)+"/"+parseInt(el.BOTON + 1)
                        : parseInt(el.BOTON - 5)+"/"+parseInt(el.BOTON + 1 - 5)
                    }`,
                    gridRow: `${
                      el.BOTON >= 6 && el.BOTON <= 9
                      ? "2/3" 
                      : "1/2"
                    }`
                  }}
                  >
                    {el.DESCRIPCION_CORTA}
                  </Box>
                )
              }

              {
                idCategoriaSelect && 
                <Box 
                  className="styleBoxCaja styleBoxSubGrupoCaja ver-mas" 
                  onClick={() => {
                    setOpenModal(true)
                    handleClickModal({ 
                      sqlQuery: 344, 
                      params: { ID_CATEGORIA: idCategoriaSelect },
                      select: setIdSubCategoriaSelect,
                      type: "subcategoria"
                    })
                  }}>
                  VER MÁS
                </Box>
              }
              
            </Box>
          </Box>
          <hr style={{ width: "100%" }} />
          {/* PRODUCTO */}
          <Box>
            <Box className="box-content-productos-caja">
              {
                listProductos && listProductos.map((el, index) => 
                  <Box 
                  className={el.ID_PRODUCTO === idProducto ? "styleBoxCaja card-gray" : "styleBoxCaja styleBoxProductoCaja" }
                  sx={{ 
                    gridColumn: `${
                      (el.BOTON % 6 === 0)  && (el.BOTON !== 12) || (el.BOTON % 11 === 0)
                      ? "1/2"
                      : el.BOTON > 0 && el.BOTON <= 5
                        ? parseInt(el.BOTON)+"/"+parseInt(el.BOTON + 1)
                        : el.BOTON > 10 && el.BOTON <= 14
                          ? parseInt(el.BOTON - 10)+"/"+parseInt(el.BOTON + 1 - 10)
                          : parseInt(el.BOTON - 5)+"/"+parseInt(el.BOTON + 1 - 5)
                    }`, 
                    gridRow: `${
                      el.BOTON >= 6 && el.BOTON <= 10
                      ? "2/3" 
                      : el.BOTON >= 9 && el.BOTON < 15 
                        ? "3/4"
                        : "1/2"
                    }`
                  }}
                  key={index}
                  onClick={() => {
                    setIdProducto(el.ID_PRODUCTO)
                    setProductos([
                      ...productos,
                      el
                    ])
                    guardarProducto(el)
                  }}
                  >
                    {el.NOMBRE.substring(0,20)}
                  </Box>
                )
              }

              {
                idSubCategoriaSelect && 
                <Box 
                className="styleBoxCaja styleBoxProductoCaja ver-mas" 
                onClick={() => {
                  setOpenModal(true)
                  handleClickModal({ 
                    sqlQuery: 345, 
                    params: { ID_SUB_CATEGORIA: idSubCategoriaSelect },
                    select: setProductos,
                    type: "producto"
                  })
                }}>
                  VER MÁS
                </Box>
              }

            </Box>
          </Box>
        </React.Fragment>

        {
          openModal && 
          <ModalSearchProduct 
            openModal={openModal} 
            setOpenModal={setOpenModal} 
            config={config}
            productos={productos}
            setProductos={setProductos}
            guardarProducto={guardarProducto}
            dataCabecera={dataCabecera}
          />
        }

        {
          openModalBusquedaProduct && 
          <ModalBusqueda 
            openModal={openModalBusquedaProduct} 
            setOpenModal={setOpenModalBusquedaProduct}
          />
        }
      </Paper>
    </Grid>
  );
}

const ModalSearchProduct = ({ openModal, setOpenModal, config, productos, setProductos, guardarProducto, dataCabecera }) => {
  const [form, setForm] = useState({ SEARCH: "" }); // STATE DE INPUTS AL ESCRIBIR
  const { setLoader } = useContext(Context);
  const [listData, setListData] = useState([])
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
    setDataElementSelect
  } = useFormTeclado(
    form, 
    true, 
    {
      name: "[data-products]",
      table: useRef(null)
    }
  )

  const searchList = () => {
    const { params, sqlQuery } = config;
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: sqlQuery,
      EndRow: 0,
      StartRow: 0,
      params: { ...params, ...dataForm, ID_CANAL_VENTA: dataCabecera.ID_CANAL_VENTA },
      fnOk: (resp) => {
        setLoader(false);
        setListData(resp.dataList)
      },
    });
  }

  const handleClickSelect = () => {
    const { select, type } = config;
    if (type === "producto") {
      setProductos([
        ...productos,
        dataElementSelect
      ])
      guardarProducto(dataElementSelect)
    }

    if (type === "subcategoria") {
      select(dataElementSelect.ID_SUB_CATEGORIA)
    }

    setOpenModal(false)
  }

  useEffect(() => {
    searchList()
  }, [])

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      full
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <Typography variant="subtitle1" sx={{ textAlign: "center" }} component="div">INGRESA PRODUCTO A BUSCAR</Typography>
          {/* <h2 style={{ textAlign: "center" }}>INGRESA PRODUCTO A BUSCAR</h2> */}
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
          <TableContainer ref={tableRef} sx={{ height: 280 }} className="scrollbar-box">
            <Table>
              <TableBody>
                {listData && listData.map((el, index) => 
                  <TableRow key={index}>
                    <TableCell 
                    sx={{ padding: "2px", position: "relative" }}
                    onClick={() => {
                      setDataElementSelect(el)
                      if (document.querySelector(`[data-products][style]`)) {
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
                        className={dataElementSelect && dataElementSelect === el ? "card-azul" : ""}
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
    </Controls.ModalComponent>
  );
};

const dataDescuento = [
  { nombre: "Nombre del producto", precio: "S/. 0000.00" },
  { nombre: "Nombre del producto", precio: "S/. 0000.00" },
  { nombre: "Nombre del producto", precio: "S/. 0000.00" },
  { nombre: "Nombre del producto", precio: "S/. 0000.00" },
  { nombre: "Nombre del producto", precio: "S/. 0000.00" },
  { nombre: "Nombre del producto", precio: "S/. 0000.00" },
  { nombre: "Nombre del producto", precio: "S/. 0000.00" },
];

const ModalBusqueda = ({ openModal, setOpenModal }) => {
  const [form, setForm] = useState({ SEARCH_PRODUCTS: "" }); // STATE DE INPUTS AL ESCRIBIR
  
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
    setDataElementSelect
  } = useFormTeclado(
    form, 
    true, 
    {
      name: "[data-products]",
      table: useRef(null)
    }
  )

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>BÚSQUEDA DE PRODUCTOS</h2>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            name="SEARCH_PRODUCTS"
            value={dataForm.SEARCH_PRODUCTS}
            icon={ICON.SEARCH}
            onClick={() => handleInputTeclado("SEARCH_PRODUCTS")}
          />
        </Grid>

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
                        sx={{ padding: "5px 0", position: "relative" }}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          spacing={3}
                          data-products={JSON.stringify(el)}
                          sx={{
                            padding: "10px 15px",
                            border: "solid 1px #ccc",
                            borderRadius: "5px",
                            position: "relative",
                            zIndex: "100",
                            background: "#FFF",
                          }}
                        >
                          <Box>
                            <Typography variant="subtitle" component="span">{el.nombre}</Typography>
                          </Box>

                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={3}
                          >
                            <Box>{el.precio}</Box>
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
}