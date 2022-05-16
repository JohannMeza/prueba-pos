import { TabContext, TabList, TabPanel } from "@mui/lab";
import {
  Grid,
  Paper,
  Stack,
  Switch,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
} from "@mui/material";
import { Box } from "@mui/system";
import React, { useContext, useEffect, useState, useCallback } from "react";
import { useHistory } from "react-router";
import Controls from "../../../../framework/components/Controls";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { useForm } from "../../../../hooks/useForm";
import { Context } from "../../../../framework/layout/ContainerLayout";
import { EnvConstants } from "../../../../EnvConstants";
import { useFormValidation } from "../../../../hooks/useFormValidation";
import { MessageUtil } from "../../../../util/MessageUtil";
import { useParams } from "react-router-dom";

let initialSearchProductos = {
  ID_CATEGORIA: 0,
  ID_SUB_CATEGORIA: 0,
  ID_TIPO_PRODUCTO: 0,
  PRODUCTO: "",
  FLG_ESTADO: 1,
};

let productosMarcadosInitial = [];

export default function VariantesDetailPage() {
  const validate = (fieldValues = data) => {
    let temp = { ...errors };
    if ("NOMBRE" in fieldValues) {
      temp.NOMBRE =
        fieldValues.NOMBRE === "" ? "Nombre de la variante es Requerido!" : "";
    }
    if ("DESCRIPCION" in fieldValues) {
      temp.DESCRIPCION =
        fieldValues.DESCRIPCION === "" ? "Descripción es Requerido!" : "";
    }
    if ("PRECIO" in fieldValues) {
      temp.PRECIO =
        fieldValues.PRECIO === "" || fieldValues.PRECIO === "0" ? "Precio es Requerido" : "";
    }
    setErrors({ ...temp });
    if (fieldValues === data) {
      return Object.values(temp).every((x) => x === "");
    }
  };

  const { setLoader } = useContext(Context);
  const [tabActive, setTabActive] = useState("1");
  const [openModal, setOpenModal] = useState(false);
  const [producto, handleProducto, resetProducto] = useForm({ ID_PRODUCTO: 0 });
  const [nombreModificador, setNombreModificador] = useState("");
  const [listProductos, setListProductos] = useState([]);
  const { id, type } = useParams();
  const { data, setData, errors, setErrors, handleInputFormChange, resetForm } =
    useFormValidation(
      {
        ID_MODIFICADOR: parseInt(id),
        CODIGO: 0,
        NOMBRE: "",
        DESCRIPCION: "",
        ESTADO: 1,
        INGRESO_COMPOSICION: 0,
        INGRESO_CANT: 0,
        PRECIO: "",
        USUARIO_MOFICICACION: "",
        FECHA_MODIFICACION: "",
        USUARIO_CREACION: "",
        FECHA_CREACION: "",
        COSTO_2: 0,
        COSTO_3: 0,
      },
      true,
      validate
    );

  // --- VARIABLES DEL COMPONENTE MODAL
  const [pageMarcados, setPageMarcados] = useState([]);
  const [productosMarcados, setProductosMarcados] = useState([]);

  // --- Asignacion Productos
  const [productoAsignados, setProductosAsignados] = useState([]);
  const [productoAsignadosCopy, setProductoAsignadosCopy] = useState([]);
  const [asigProdForm, handleAsigProdForm, resetAsigProdForm] = useForm({ CATEGORIA: "", SUBCATEGORIA: "", NOMBRE_PRODUCTO: "" });
  const [pagination, setPagination] = useState({
    rowsPerPage: 10,
    page: 0,
    total: 0,
  });
  const [categorias, setCategorias] = useState([])
  const [subCategorias, setSubCategorias] = useState([])

  const [isCheckedDelete, setIsCheckedDelete] = useState(false)
  const [isCheckedHeadDelete, setIsCheckedHeadDelete] = useState(false)
  const [productsCheckedDelete, setProductsCheckedDelete] = useState([])
  const [productsCheckedPageDelete, setProductsCheckedPageDelete] = useState([])

  // --- COMPOSICION DE LA VARIANTE
  const [composicionVariante, setComposicionVariante] = useState([]);
  const [idVariante, setIdVariante] = useState(null);
  const [idModificador, setIdModificador] = useState(null);
  const listSearchProductos = useCallback(() => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 262,
      IsPaginated: true,
      params: {},
      fnOk: (resp) => {
        setListProductos(resp.dataList);
        setLoader(false);
      },
    });
  }, [setLoader]);

  const [composionVarianteForm, setComposionVarianteForm] = useState({});
  const { 
    data: composicionData, 
    setData: composicionSetData, 
    errors: composicionDataErrors, 
    setErrors: composicionDataSetErrors, 
    handleInputFormChange: composicionInputFormChange, 
    resetForm: composicionResetForm
  } = useFormValidation({
    CANT_CONSUMO: []
  }, true, validate);
  

  const handleTabChange = (event, newValue) => {
    setTabActive(newValue);
  };

  const requestInsertAndDelete = (type = "null", idProducto, idVariante) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 280,
      params: {
        TYPE: type,
        ID_PRODUCTO: idProducto,
        ID_VARIANTE: idVariante,
      },
      fnOk: (resp) => {
        const message = resp?.message;
        MessageUtil("success", "En Hora buena!", message);
      },
    });
  };

  // --- PETICIONES
  const cargarCategorias = (ID_TIPO_PRODUCTO = 0) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 289,
      params: { },
      fnOk: (resp) => {
        setCategorias(resp.dataList);
      },
    });
  };

  const cargarSubCategorias = (NOMBRE_CATEGORIA = '') => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 290,
      params: { NOMBRE_CATEGORIA },
      fnOk: (resp) => {
        setSubCategorias(resp.dataList);
      },
    });
  };

  const guardarNuevoVariante = () => {
    if (type === "new") {
      productosMarcados.forEach((el) => {
        if (!productosMarcadosInitial.includes(el)) {
          requestInsertAndDelete("null", el);
          setProductosAsignados([]);
          setProductosMarcados([]);
          setPageMarcados([]);

          setComposicionVariante([]);
          setComposionVarianteForm({});
        }
      });
      saveComposicionVariante("null");
      resetForm();
      productosMarcadosInitial = productosMarcados;
    }
  };

  const guardarVariante = () => {
    if (validate()) {
      setLoader(true);
      setData({
        ...data,
        ID_MODIFICADOR: type === "new" ? id : idModificador,
      });

      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
        queryId: 265,
        params: { ...data },
        fnOk: (resp) => {
          const message = resp?.message;
          MessageUtil("success", "En Hora buena!", message);
          setLoader(false);
          guardarNuevoVariante();
          guardarComposicionProducto();
        },
      });

      if (type === "update") {
        productosMarcadosInitial.forEach((el) => {
          if (!productosMarcados.includes(el)) {
            if (!id) return;
            requestInsertAndDelete("delete", el, parseInt(id));
          }
        });

        productosMarcados.forEach((el) => {
          if (!productosMarcadosInitial.includes(el)) {
            if (!id) return;
            requestInsertAndDelete("insert", el, parseInt(id));
          }
        });

        productosMarcadosInitial = productosMarcados;
      }
    }
  };

  const getModificadorById = useCallback(
    (idModifi) => {
      setLoader(true);
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
        queryId: 266,
        params: { ID_MODIFICADOR: idModifi },
        fnOk: (resp) => {
          setIdModificador(idModifi);
          setNombreModificador(resp.dataObject.NOMBRE_MODIFI);
          setLoader(false);
        },
      });
    },
    [setLoader]
  );

  const getVarianteById = useCallback(() => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
      queryId: 267,
      params: { ID_VARIANTE: parseInt(id) },
      fnOk: (resp) => {
        getModificadorById(resp.dataObject.ID_MODIFICADOR);
        setIdVariante(id);
        setData(resp.dataObject);
        setLoader(false);
      },
    });
  }, [getModificadorById, id, setData, setLoader, type]);

  const getProductosAsignados = useCallback(
    (id) => {
      setLoader(true);
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
        queryId: 281,
        params: { ID_VARIANTE: id },
        fnOk: (resp) => {
          let copyDataProductosAsig = Array.from(
            resp.dataList,
            (el) => el.ID_PRODUCTO
          );
          productosMarcadosInitial = copyDataProductosAsig;
          setProductosMarcados(copyDataProductosAsig);

          setProductosAsignados(resp.dataList);
          setLoader(false);

          setPagination({
            total: resp.dataList.length || 0,
            page: pagination.page,
            rowsPerPage: pagination.rowsPerPage,
          });

          setProductoAsignadosCopy(
            resp.dataList.slice(
              pagination.page * pagination.rowsPerPage,
              pagination.rowsPerPage
            )
          );
        },
      });
    },
    [setLoader]
  );

  const searchProductById = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
      queryId: 279,
      params: { ...producto },
      fnOk: (resp) => {
        composicionData.CANT_CONSUMO.push(resp.dataObject)
        // composicionSetData({ ...composicionData, CANT_CONSUMO: resp.dataObject});
        setLoader(false);
        resetProducto();
      },
    });
  };

  const newComposicionVariante = (type, idProducto, value) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 283,
      params: {
        TYPE: type,
        ID_PRODUCTO: idProducto,
        ID_VARIANTE: id,
        CANT_CONSUMO: value,
      },
      fnOk: (resp) => {
        setLoader(false);
      },
    });
  };

  const saveComposicionVariante = (type = "null") => {
    // let arrayIdComposicionVariante = Array.from(
    //   composicionVariante,
    //   (el) => el.ID_PRODUCTO
    // );

    // setLoader(true)
    composicionData.CANT_CONSUMO.forEach((el) => {
      // let valueComposicionVariante =
      //   composionVarianteForm[`CANT_CONSUMO_${el}`] ||
      //   document.querySelector(
      //     `.cantConsumo[data-id-cant-consumo="CANT_CONSUMO_${el}"]`
      //   ).textContent;
      // console.log(valueComposicionVariante);
      newComposicionVariante(type, el.ID_PRODUCTO, el.CANT_CONSUMO);
    });
  };

  const getComposicionVariante = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
      queryId: 285,
      params: { ID_VARIANTE: id },
      fnOk: (resp) => {
        composicionSetData({
          CANT_CONSUMO: resp.dataList || []
        });
        setLoader(false);
      },
    });
  };

  //  --- LOGICA DELCOMPONENTE MODAL
  const handleCheckIdProduct = (row) => {
    if (productosMarcados.includes(row.ID_PRODUCTO)) {
      let copyProductMarcados = productosMarcados.filter(
        (el) => el !== row.ID_PRODUCTO
      );
      let copyProductAsignados = productoAsignados.filter(
        (el) => el.ID_PRODUCTO !== row.ID_PRODUCTO
      );

      setProductosMarcados(copyProductMarcados);
      setProductosAsignados(copyProductAsignados);

      setProductoAsignadosCopy(
        copyProductAsignados.slice(
          pagination.page * pagination.rowsPerPage,
          pagination.page * pagination.rowsPerPage + pagination.rowsPerPage
        )
      );
      setPagination({
        ...pagination,
        total: copyProductAsignados.length || 0,
      });
      return;
    }
    setProductosMarcados([...productosMarcados, row.ID_PRODUCTO]);
    setProductosAsignados([...productoAsignados, row]);

    setProductoAsignadosCopy(
      productoAsignados.slice(
        pagination.page * pagination.rowsPerPage,
        pagination.rowsPerPage
      )
    );
    setPagination({
      ...pagination,
      total: productoAsignados.length + 1 || 0,
    });
  };

  // --- LOGICA DE LA ASIGNACION DE PRODUCTOS
  const handleChangePage = (event, newPage) => {
    setPagination({ ...pagination, page: newPage });
    setProductoAsignadosCopy(
      productoAsignados.slice(
        newPage * pagination.rowsPerPage,
        newPage * pagination.rowsPerPage + pagination.rowsPerPage
      )
    );
  };

  const handleChangeRowsPerPage = (event) => {
    setPagination({
      page: 0,
      total: productoAsignados.length || 0,
      rowsPerPage: event.target.value,
    });

    setProductoAsignadosCopy(
      productoAsignados.slice(0 * event.target.value, event.target.value)
    );
  };

  const handleInputChangeComposicion = (e, index) => {
    const list = [...composicionData.CANT_CONSUMO];
    const { name, value, checked, type } = e?.target;
    list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;
    composicionSetData({...composicionData, CANT_CONSUMO: list});
  }

  const handleChangeForm = (e) => {
    handleAsigProdForm(e);
    if (e.target.name === "CATEGORIA") {
      cargarSubCategorias(e.target.value);
    }
  };

  const filtradoProductos = () => {
    let filterProducts = [];
    if (asigProdForm.CATEGORIA) {
      if (asigProdForm.SUBCATEGORIA) {
        if (asigProdForm.NOMBRE_PRODUCTO) {
          filterProducts = productoAsignados.filter(el => 
            el.CATEGORIA === asigProdForm.CATEGORIA && 
            el.SUB_CATEGORIA === asigProdForm.SUBCATEGORIA &&
            el.NOMBRE_PRODUCTO.match(new RegExp(`${asigProdForm.NOMBRE_PRODUCTO}`, 'ig'))
          )
          setProductoAsignadosCopy(filterProducts)
          
          setPagination({
            page: 0,
            total: filterProducts.length || 0,
            rowsPerPage: 10,
          });
        } else {
          filterProducts = productoAsignados.filter(el => 
            el.CATEGORIA === asigProdForm.CATEGORIA && 
            el.SUB_CATEGORIA === asigProdForm.SUBCATEGORIA
          )

          setProductoAsignadosCopy(filterProducts)
          setPagination({
            page: 0,
            total: filterProducts.length || 0,
            rowsPerPage: 10,
          });
        }
      } else {
        filterProducts = productoAsignados.filter(el => 
          el.CATEGORIA === asigProdForm.CATEGORIA
        )
        setProductoAsignadosCopy(filterProducts)
        setPagination({
          page: 0,
          total: filterProducts.length || 0,
          rowsPerPage: 10,
        });

      }
    } else {
      setProductoAsignadosCopy(productoAsignados.slice(0 * 10, 10))
      setPagination({
        page: 0,
        total: productoAsignados.length || 0,
        rowsPerPage: 10,
      });
    }
    
  }

  const checkedDeleteProduct = (idProduct) => {
    if (productsCheckedDelete.includes(idProduct)) {
      // Eliminar productos marcadas
      let productChecked = productsCheckedDelete.filter(el => el !== idProduct)
      setProductsCheckedDelete(productChecked)
    } else {
      // Añadir productos marcadas
      setProductsCheckedDelete([
        ...productsCheckedDelete,
        idProduct
      ])
    }
  }

  const addProductDelete = (productsDelete, isValue) => {
    if (isValue) {
      // agregar
      let addProductsDelete =  Array.from(productsDelete, el => el.ID_PRODUCTO);

      let result = addProductsDelete.filter((item, index)=>{
        return addProductsDelete.indexOf(item) === index;
      })
      
      setProductsCheckedDelete([
        ...productsCheckedDelete,
        ...result
      ])
    } else {
      // quitar
      let addProductsDelete =  Array.from(productsDelete, el => el.ID_PRODUCTO);
      let desmarcarProductos = productsCheckedDelete.filter(el => !addProductsDelete.includes(el))
      setProductsCheckedDelete(desmarcarProductos)
    }
  }

  const hiddenBotonEliminar = (value) => {
    if (productsCheckedPageDelete.length > 0) {
      setIsCheckedDelete(true)
    } else {
      setIsCheckedDelete(false)
    }
  }

  const handleCheckPageHeadDelete = (page) => {
    hiddenBotonEliminar()

    if (productsCheckedPageDelete.includes(page)) {
      // Eliminar paginas marcadas
      let pageCheked = productsCheckedPageDelete.filter(el => el !== page)
      setProductsCheckedPageDelete(pageCheked)
      addProductDelete(productoAsignadosCopy, false)
    } else {
      // Añadir paginas marcadas
      setProductsCheckedPageDelete([
        ...productsCheckedPageDelete,
        pagination.page
      ])

      addProductDelete(productoAsignadosCopy, true)
    }
  }

  const cancelarEliminacion = () => {
    setProductsCheckedDelete([])
    setProductsCheckedPageDelete([])
  }

  const eliminarProductosMulti = () => {
    let deleteProductosMulti = productoAsignados.filter(el => !productsCheckedDelete.includes(el.ID_PRODUCTO))
    let deleteProductosMarcados = Array.from(deleteProductosMulti, el => el.ID_PRODUCTO);;

    setProductosMarcados(deleteProductosMarcados)
    
    setProductosAsignados(deleteProductosMulti)
    setProductoAsignadosCopy(deleteProductosMulti)

    setPagination({
      page: 0,
      total: deleteProductosMulti.length || 0,
      rowsPerPage: 10,
    });

    setProductsCheckedDelete([])
    setProductsCheckedPageDelete([])
  }


  // --- LOGICA DE COMPOSICION VARIANTE
  const handleComposionVarianteForm = (e) => {
    const { name, value } = e.target;
    setComposionVarianteForm({
      ...composionVarianteForm,
      [name]: value,
    });
  };

  const deleteProductoComposicion = (idProducto) => {
    let copyDataComposicionVariante = composicionData.CANT_CONSUMO.filter(
      (el) => el.ID_PRODUCTO !== idProducto
    );
    composicionSetData({CANT_CONSUMO: copyDataComposicionVariante});
  };

  const agregarProducto = () => {
    if (!producto.ID_PRODUCTO) return;
    if (
      composicionData.CANT_CONSUMO.length > 0 &&
      composicionData.CANT_CONSUMO.find((el) => el.ID_PRODUCTO === producto.ID_PRODUCTO)
    )
    return MessageUtil("warning", "Advertencia!", "El producto ya esta añadido");

    setLoader(true);
    searchProductById();
  };

  const guardarComposicionProducto = () => {
    if (type === "update") {
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
        queryId: 284,
        params: {
          ID_VARIANTE: id,
        },
        fnOk: (resp) => {
          saveComposicionVariante("insert");
        },
      });
    }
  };

  useEffect(() => {
    listSearchProductos();
    cargarCategorias()

    if (idVariante) getProductosAsignados(idVariante);

    if (type === "update") {
      getVarianteById();
      getComposicionVariante();
    } else {
      getModificadorById(id);
      productosMarcadosInitial = [];
    }
  }, [
    getModificadorById,
    getVarianteById,
    type,
    listSearchProductos,
    id,
    idVariante,
    getProductosAsignados,
  ]);

  return (
    <TabContext value={tabActive}>
      <TabList onChange={handleTabChange}>
        <Tab label="DATOS GENERALES" value="1"></Tab>
        <Tab label="ÁREAS DESCARGA" value="2"></Tab>
      </TabList>

      <TabPanel value="1">
        <Grid container spacing={3}>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>
              <React.Fragment>
                <Box>
                  <Controls.Title>Información de la Variante</Controls.Title>

                  <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack
                      direction="row"
                      spacing={2}
                      alignItems="center"
                      justifyContent="right"
                    >
                      <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                        <Controls.InputComponent
                          label="Código"
                          value={data.CODIGO || "AUTOGENERADO"}
                          name="CODIGO"
                          disabled
                        />
                      </Grid>

                      <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                        <span
                          className="bg-base"
                          style={{
                            width: "100%",
                            display: "inline-block",
                            padding: "10px 0",
                            textAlign: "center",
                          }}
                        >
                          {type === "new" ? "NUEVO" : data.ESTADO ? "ACTIVO" : "INACTIVO"}
                        </span>
                      </Grid>
                    </Stack>
                  </Grid>

                  <br />

                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                      <Controls.InputComponent
                        label="Visualiza el Modificador"
                        value={nombreModificador}
                        disabled
                      />
                    </Grid>

                    <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                      <Controls.InputComponent
                        label="Nombre de la Variante"
                        name="NOMBRE"
                        value={data.NOMBRE}
                        error={errors.NOMBRE}
                        onChange={handleInputFormChange}
                      />
                    </Grid>

                    <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                      <Controls.InputComponent
                        label="Descripción de la Variante"
                        name="DESCRIPCION"
                        value={data.DESCRIPCION}
                        error={errors.DESCRIPCION}
                        onChange={handleInputFormChange}
                      />
                    </Grid>
                  </Grid>
                </Box>
              </React.Fragment>
            </Paper>

            <br />

            <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>
              <React.Fragment>
                <Box>
                  <Controls.Title>Propiedades</Controls.Title>

                  <Grid container spacing={2}>
                    <Grid item xs={6} sm={6} md={3} lg={3} xl={3} xxl={3}>
                      <Stack spacing={2} direction="row" alignItems="center">
                        <Grid item xs={2} sm={2}>
                          Estado
                        </Grid>
                        <Grid item xs={2} sm={2}>
                          <Switch
                            name="ESTADO"
                            checked={data.ESTADO ? true : false}
                            onChange={handleInputFormChange}
                          />
                        </Grid>
                        <Grid item xs={2} sm={2}>
                          {data.ESTADO ? "Activo" : "Inactivo"}
                        </Grid>
                      </Stack>
                    </Grid>

                    <Grid item xs={6} sm={6} md={4} lg={4} xl={4} xxl={4}>
                      <Stack spacing={2} direction="row" alignItems="center">
                        <Grid item xs={6} sm={6}>
                          Requiere ingresar composición
                        </Grid>
                        <Grid item xs={2} sm={2}>
                          <Switch
                            name="INGRESO_COMPOSICION"
                            checked={data.INGRESO_COMPOSICION ? true : false}
                            onChange={handleInputFormChange}
                          />
                        </Grid>
                        <Grid item xs={2} sm={2}>
                          {data.INGRESO_COMPOSICION ? "Activo" : "Inactivo"}
                        </Grid>
                      </Stack>
                    </Grid>

                    <Grid item xs={6} sm={6} md={4} lg={4} xl={4} xxl={4}>
                      <Stack spacing={2} direction="row" alignItems="center">
                        <Grid item xs={6} sm={6}>
                          Requiere ingreso de Cantidad
                        </Grid>
                        <Grid item xs={2} sm={2}>
                          <Switch
                            name="INGRESO_CANT"
                            checked={data.INGRESO_CANT ? true : false}
                            onChange={handleInputFormChange}
                          />
                        </Grid>
                        <Grid item xs={2} sm={2}>
                          {data.INGRESO_CANT ? "Activo" : "Inactivo"}
                        </Grid>
                      </Stack>
                    </Grid>
                  </Grid>
                </Box>
              </React.Fragment>
            </Paper>

            <br />

            <Paper
              style={{ display: data.INGRESO_COMPOSICION ? "block" : "none" }}
              sx={{ p: 2, display: "flex", flexDirection: "column" }}
            >
              <React.Fragment>
                <Box>
                  <Controls.Title>Composición de la Variante</Controls.Title>
                  <Grid container spacing={2}>
                    <Grid item xs={6} sm={6} md={3} lg={3} xl={3} xxl={3}>
                      La Variante esta formada por:
                    </Grid>

                    <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                      <Stack direction="row" spacing={1} alignItems="left">
                        <Controls.SearchComponent
                          label="Ingresa Producto"
                          name="ID_PRODUCTO"
                          list={listProductos}
                          icon={ICON.SEARCH}
                          value={producto.ID_PRODUCTO}
                          onChange={handleProducto}
                        />
                        <Controls.ButtonComponent
                          title="Añadir"
                          className="button-blue"
                          icon={ICON.ADD}
                          onClick={agregarProducto}
                        />
                      </Stack>
                    </Grid>
                  </Grid>

                  <br />

                  <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} size="small">
                      <TableHead className={"header-table"}>
                        <TableRow>
                          <TableCell>PRODUCTO</TableCell>
                          <TableCell>CANT. CONSUMO</TableCell>
                          <TableCell>U .CONSUMO</TableCell>
                          <TableCell></TableCell>
                        </TableRow>
                      </TableHead>

                      <TableBody>
                        {composicionData.CANT_CONSUMO?.length > 0 ? (
                          composicionData.CANT_CONSUMO.map((row, i) => (
                            <TableRow
                              key={i}
                              sx={{
                                "&:last-child td, &:last-child th": {
                                  border: 0,
                                },
                              }}
                            >
                              <TableCell align="left">
                                {row.NOMBRE_PRODUCTO}
                              </TableCell>
                              <TableCell align="left">
                                {/* {row.CANT_CONSUMO ? (
                                  <span
                                    className="cantConsumo"
                                    data-id-cant-consumo={`CANT_CONSUMO_${row.ID_PRODUCTO}`}
                                  >
                                    {row.CANT_CONSUMO}
                                  </span>
                                ) : (
                                  <Controls.InputComponent
                                    label="Cantidad de consumo"
                                    name={`CANT_CONSUMO_${row.ID_PRODUCTO}`}
                                    value={
                                      composionVarianteForm[
                                        `CANT_CONSUMO_${row.ID_PRODUCTO}`
                                      ]
                                    }
                                    onChange={(e) =>
                                      handleComposionVarianteForm(
                                        e,
                                        row.ID_PRODUCTO
                                      )
                                    }
                                  />
                                  )} */}
                                  <Controls.InputComponent
                                    label="Cantidad de consumo"
                                    name={'CANT_CONSUMO'}
                                    value={row.CANT_CONSUMO || ''}
                                    onChange={(e) => handleInputChangeComposicion(e, i)}
                                  />
                              </TableCell>
                              <TableCell align="left">
                                <Controls.InputComponent
                                  label="Unidad"
                                  value={row.DESCRIPCION}
                                />
                              </TableCell>

                              <TableCell align="center">
                                <Stack
                                  direction="row"
                                  spacing={1}
                                  alignItems="center"
                                  justifyContent="center"
                                >
                                  <Controls.ButtonIconComponent
                                    title="Eliminar"
                                    icon={ICON.DELETE}
                                    onClick={() =>
                                      deleteProductoComposicion(row.ID_PRODUCTO)
                                    }
                                  />
                                </Stack>
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell p={10} colSpan="5" align="center">
                              Sin productos añadido
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  {openModal && (
                    <ModalAddProductos
                      openModal={openModal}
                      setOpenModal={setOpenModal}
                      productoAsignados={productoAsignados}
                      setProductosAsignados={setProductosAsignados}
                      pageMarcados={pageMarcados}
                      setPageMarcados={setPageMarcados}
                      productosMarcados={productosMarcados}
                      setProductosMarcados={setProductosMarcados}
                      handleCheckIdProduct={handleCheckIdProduct}
                      setProductoAsignadosCopy={setProductoAsignadosCopy}
                      setPagination={setPagination}
                    />
                  )}
                </Box>
              </React.Fragment>
            </Paper>

            <br />

            <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>
              <React.Fragment>
                <Box>
                  <Controls.Title>Asignación de Productos</Controls.Title>
                </Box>

                <Grid container spacing={2}>
                  <Grid item xs={2}>
                    Filtros:
                  </Grid>

                  <Grid item xs={3}>
                    <Controls.SelectComponent 
                      label="Categoria"
                      name="CATEGORIA"
                      list={categorias}
                      onChange={handleChangeForm}
                      value={asigProdForm.CATEGORIA}
                    />
                  </Grid>

                  <Grid item xs={3}>
                    <Controls.SelectComponent 
                      label="Subcategoria"
                      name="SUBCATEGORIA"
                      list={subCategorias}
                      onChange={handleChangeForm}
                      value={asigProdForm.SUBCATEGORIA}
                    />
                  </Grid>

                  <Grid item xs={3}>
                    <Controls.InputComponent 
                      label="Busca Producto"
                      name="NOMBRE_PRODUCTO"
                      onChange={handleChangeForm}
                      value={asigProdForm.NOMBRE_PRODUCTO}
                    />
                  </Grid>
                </Grid>

                <br />

                <Grid container spacing={2} sx={{ pl: 2 }}>
                  <Grid item xs={12} sm={12} lg={12} xl={12} xxl={12}>
                    <React.Fragment>
                      <Stack
                        spacing={3}
                        direction="row"
                        justifyContent="center"
                        alignItems="center"
                      >
                        <Controls.ButtonComponent
                          title="Borrar selección"
                          icon={ICON.BACK}
                          className="button-secondary"
                          size="small"
                          onClick={() => resetAsigProdForm()}
                        />

                        <Controls.ButtonComponent
                          title="Filtrar"
                          icon={ICON.SAVE}
                          className="button-principal"
                          size="small"
                          onClick={filtradoProductos}
                        />
                      </Stack>
                    </React.Fragment>
                  </Grid>
                </Grid>

                <br />

                <TableContainer component={Paper}>
                  <Table sx={{ minWidth: 650 }} size="small">
                    <TableHead className="header-table">
                      <TableRow>
                        <TableCell>
                          <Controls.CheckComponent
                            name="CHECK_HEAD"
                            checked={productsCheckedPageDelete.includes(pagination.page)}
                            value={isCheckedHeadDelete}
                            onChange={() => handleCheckPageHeadDelete(pagination.page)}
                          />
                        </TableCell>
                        <TableCell>CÓDIGO</TableCell>
                        <TableCell>CATEGORIA</TableCell>
                        <TableCell>SUBCATEGORIA</TableCell>
                        <TableCell>PRODUCTO</TableCell>
                        <TableCell>
                          <Controls.ButtonComponent
                            title="AÑADIR PRODUCTO"
                            icon={ICON.ADD}
                            className="button-blue"
                            onClick={() => setOpenModal(true)}
                          />
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {productoAsignadosCopy?.length > 0 ? (
                        productoAsignadosCopy.map((row, i) => (
                          <TableRow
                            key={i}
                            sx={{
                              "&:last-child td, &:last-child th": {
                                border: 0,
                              },
                            }}
                          >
                            <TableCell>
                              <Controls.CheckComponent
                                checked={productsCheckedDelete.includes(row.ID_PRODUCTO)}
                                onChange={() => checkedDeleteProduct(row.ID_PRODUCTO)}
                              />
                            </TableCell>
                            <TableCell align="center">
                              {row.CODIGO_PRODUCTO}
                            </TableCell>
                            <TableCell align="left">{row.CATEGORIA}</TableCell>
                            <TableCell align="left">
                              {row.SUB_CATEGORIA}
                            </TableCell>
                            <TableCell align="left">
                              {row.NOMBRE_PRODUCTO}
                            </TableCell>
                            <TableCell align="center">
                              <Stack
                                direction="row"
                                spacing={1}
                                alignItems="center"
                                justifyContent="center"
                              >
                                <Controls.ButtonIconComponent
                                  title="Eliminar"
                                  icon={ICON.DELETE}
                                  onClick={() => handleCheckIdProduct(row)}
                                />
                              </Stack>
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell p={10} colSpan="6" align="center">
                            Aquí se añadirán los productos que tengan la variante
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
                <TablePagination
                  component="div"
                  count={pagination.total || 1}
                  rowsPerPage={pagination.rowsPerPage}
                  page={pagination.page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                />

                <br />

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                    {productsCheckedDelete.length > 0 &&
                      <Stack direction="row" justifyContent="right" spacing={2}>
                        <span><b>({productsCheckedDelete.length})</b>Elementos selecionados</span>
                        
                        <Stack
                          spacing={3}
                          direction="row"
                          justifyContent="center"
                          alignItems="center"
                        >
                          <Controls.ButtonComponent
                            title="CANCELAR"
                            className="button-secondary"
                            size="small"
                            onClick={cancelarEliminacion}
                          />

                          <Controls.ButtonComponent
                            title="ELIMINAR"
                            className="button-principal"
                            size="small"
                            onClick={eliminarProductosMulti}
                          />
                        </Stack>
                      </Stack>  
                    }
                  </Grid>

                  <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                    <Stack direction="row" justifyContent="right">
                      <Grid item xs={4}>
                        <Controls.InputComponent
                          label="Número de Productos"
                          value={productosMarcados.length}
                          disabled
                        />
                      </Grid>
                    </Stack>
                  </Grid>
                </Grid>
              </React.Fragment>
            </Paper>

            <br />

            <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>
              <React.Fragment>
                <Box>
                  <Controls.Title>Precio de la Variante</Controls.Title>
                  <Grid container spacing={2}>
                    <Grid item xs={3}>
                      Varia el precio en
                    </Grid>
                    <Grid item xs={3}>
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <span>{ICON.ADD}</span>
                        <Controls.InputComponent
                          label="Monto de Incremento"
                          value={data.PRECIO}
                          name="PRECIO"
                          error={errors.PRECIO}
                          onChange={handleInputFormChange}
                        />
                      </Stack>
                    </Grid>
                    <Grid item xs={2}>
                      <Controls.InputComponent value="SOLES" disabled />
                    </Grid>
                  </Grid>
                </Box>
              </React.Fragment>
            </Paper>

            <br />

            <Controls.AuditoriaComponent value={data} />

            <br />

            <ButtonBottomComponent guardarVariante={guardarVariante} />
          </Grid>
        </Grid>
      </TabPanel>

      <TabPanel value="2">
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>
              <React.Fragment>
                <Box>
                  <Controls.Title>Información de la Variante</Controls.Title>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                      <Controls.InputComponent label="Operador" disabled />
                    </Grid>
                    <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                      <Controls.InputComponent disabled />
                    </Grid>
                    <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                      <Controls.InputComponent disabled />
                    </Grid>
                  </Grid>
                </Box>
              </React.Fragment>
            </Paper>

            <br />

            <Paper sx={{ p: 2, display: "flex", flexDIrection: "column" }}>
              <React.Fragment>
                <Box>
                  <Controls.Title>
                    Configuración de áreas de Descarga
                  </Controls.Title>
                  <br />
                  Selecciona Tiendas
                  <br />
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                      <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 650 }} size="small">
                          <TableHead className="header-table">
                            <TableRow>
                              <TableCell>TIENDAS DEL PRODUCTO</TableCell>
                            </TableRow>
                          </TableHead>

                          <TableBody>
                            <TableRow>
                              <TableCell align="center">
                                <Stack
                                  direction="row"
                                  justifyContent="space-between"
                                  spacing={2}
                                >
                                  <span>PSA 28 De julio</span>
                                  <span>{ICON.ARROW_RIGHT}</span>
                                </Stack>
                              </TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Grid>
                    <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <span>APLICAR CONFIGURACIÓN A TODAS LAS TIENDAS</span>
                        <Controls.ButtonComponent
                          title="APLICAR"
                          icon={ICON.CHECK}
                          className="button-blue"
                        />
                      </Stack>

                      <br />

                      <TableContainer component={Paper}>
                        <Table>
                          <TableHead className="header-table">
                            <TableRow>
                              <TableCell>CÓDIGO</TableCell>
                              <TableCell>PRODUCTO</TableCell>
                              <TableCell>ÁREA DE DESCARGA</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            <TableRow>
                              <TableCell>
                                <Controls.InputComponent />
                              </TableCell>
                              <TableCell>
                                <Controls.InputComponent />
                              </TableCell>
                              <TableCell>
                                <Controls.InputComponent />
                              </TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Grid>
                  </Grid>
                </Box>
              </React.Fragment>
            </Paper>

            <br />

            <Grid container spacing="2">
              <Grid item xs={6} sm={4} md={3} lg={3} xl={3} xxl={3}>
                <Stack direction="row" spacing={2}>
                  <small>Creado por:</small>
                  <small>User Name 1234</small>
                </Stack>
              </Grid>
              <Grid item xs={6} sm={4} md={3} lg={3} xl={3} xxl={3}>
                <Stack direction="row" spacing={2}>
                  <small>Fecha de creación:</small>
                  <small>11/01/2021 10:30AM</small>
                </Stack>
              </Grid>
              <Grid item xs={6} sm={4} md={3} lg={3} xl={3} xxl={3}>
                <Stack direction="row" spacing={2}>
                  <small>Fecha de modific:</small>
                  <small>11/01/2021 10:30AM</small>
                </Stack>
              </Grid>
              <Grid item xs={6} sm={4} md={3} lg={3} xl={3} xxl={3}>
                <Stack direction="row" spacing={2}>
                  <small>Modificado por:</small>
                  <small>User Name 1234</small>
                </Stack>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </TabPanel>
    </TabContext>
  );
}

const ModalAddProductos = ({
  openModal,
  setOpenModal,
  productoAsignados,
  setProductosAsignados,

  pageMarcados,
  setPageMarcados,
  productosMarcados,
  setProductosMarcados,

  handleCheckIdProduct,

  setProductoAsignadosCopy,
  setPagination: setPaginationProdCopy,
}) => {
  const { setLoader } = useContext(Context);
  const [form, handleInputChange, reset] = useForm(initialSearchProductos);
  const [checkHead] = useState({ CHECK_HEAD: false });
  const [pagination, setPagination] = useState({
    rowsPerPage: 10,
    page: 0,
    total: 0,
  });
  const [tipoProducto, setTipoProducto] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [subCategorias, setSubCategorias] = useState([]);
  const [dataProduct, setDataProduct] = useState([]);

  // --- PETICIONES

  const cargarTipoProducto = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 105,
      fnOk: (resp) => {
        setTipoProducto(resp.dataList);
      },
    });
  };

  const cargarCategorias = (ID_TIPO_PRODUCTO = 0) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 33,
      params: { ID_TIPO_PRODUCTO },
      fnOk: (resp) => {
        setCategorias(resp.dataList);
      },
    });
  };

  const cargarSubCategorias = (ID_CATEGORIA = 0) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 95,
      params: { ID_CATEGORIA },
      fnOk: (resp) => {
        setSubCategorias(resp.dataList);
      },
    });
  };

  const searchProductos = (rowsPerPage, page) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 96,
      IsPaginated: true,
      StartRow: rowsPerPage,
      EndRow: page,
      OrderBy: "",
      params: { ...form },
      fnOk: (resp) => {
        setDataProduct(resp.dataList);
        setPagination({ total: resp.total, page, rowsPerPage });
        setLoader(false);
      },
    });
  };

  // --- PAGINACION

  const handleChangePage = (event, newPage) => {
    searchProductos(pagination.rowsPerPage, newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    searchProductos(event?.target?.value, 0);
    setPageMarcados([]);
  };

  // --- LOGICA DEL COMPONENTE

  const handleCheckHead = (event) => {
    let { checked } = event.target;
    let arrProductos = productosMarcados.filter((el) => el);
    dataProduct.forEach((product) => {
      if (checked) {
        if (!arrProductos.includes(product.ID_PRODUCTO)) {
          productoAsignados.push(product);
          arrProductos.push(product.ID_PRODUCTO);
          return;
        }
      } else {
        let index = arrProductos.indexOf(product.ID_PRODUCTO);
        if (index !== -1) {
          productoAsignados.splice(index, 1);
          arrProductos.splice(index, 1);
        }
      }
    });

    setPaginationProdCopy({
      page: 0,
      rowsPerPage: 10,
      total: productoAsignados.length || 0,
    });
    setProductoAsignadosCopy(productoAsignados.slice(0, 10));
    setProductosMarcados(arrProductos);
  };

  const handleChangeForm = (e) => {
    handleInputChange(e);
    if (e.target.name === "ID_TIPO_PRODUCTO") {
      cargarCategorias(e.target.value);
    }
    if (e.target.name === "ID_CATEGORIA") {
      cargarSubCategorias(e.target.value);
    }
  };

  const handleCheckPage = (e) => {
    handleCheckHead(e);

    if (pageMarcados.includes(pagination.page)) {
      let copyProductMarcados = pageMarcados.filter(
        (el) => el !== pagination.page
      );
      setPageMarcados(copyProductMarcados);
      return;
    }

    setPageMarcados([...pageMarcados, pagination.page]);
  };

  const closeModal = () => {
    setOpenModal(false);
  };

  // --- ASIGNACION PRODUCTO

  useEffect(() => {
    cargarTipoProducto();
    searchProductos(pagination.rowsPerPage, pagination.page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      title="Buscar Productos"
      maxWidth="lg"
    >
      <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          <Box>
            <Controls.Title>Filtros de Búsqueda</Controls.Title>
            <Grid container spacing={2} sx={{ pl: 2, pr: 2 }}>
              <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                <Controls.SelectComponent
                  label="Tipo de Producto"
                  name="ID_TIPO_PRODUCTO"
                  list={tipoProducto}
                  value={form.ID_TIPO_PRODUCTO}
                  onChange={handleChangeForm}
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                <Controls.SelectComponent
                  label="Categoria"
                  name="ID_CATEGORIA"
                  list={categorias}
                  value={form.ID_CATEGORIA}
                  onChange={handleChangeForm}
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                <Controls.SelectComponent
                  label="Subcategoria"
                  name="ID_SUB_CATEGORIA"
                  list={subCategorias}
                  value={form.ID_SUB_CATEGORIA}
                  onChange={handleChangeForm}
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                <Controls.InputComponent
                  label="Ingresa Producto"
                  name="PRODUCTO"
                  icon={ICON.SEARCH}
                  value={form.PRODUCTO}
                  onChange={handleChangeForm}
                />
              </Grid>
            </Grid>

            <br />

            <Grid container spacing={2} sx={{ pl: 2 }}>
              <Grid item xs={12} sm={12} lg={12} xl={12} xxl={12}>
                <React.Fragment>
                  <Stack
                    spacing={3}
                    direction="row"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <Controls.ButtonComponent
                      title="Borrar selección"
                      icon={ICON.BACK}
                      className="button-secondary"
                      size="small"
                      onClick={() => reset()}
                    />

                    <Controls.ButtonComponent
                      title="Filtrar"
                      icon={ICON.SAVE}
                      className="button-principal"
                      size="small"
                      onClick={() => searchProductos(pagination.rowsPerPage, 0)}
                    />
                  </Stack>
                </React.Fragment>
              </Grid>
            </Grid>
          </Box>
        </React.Fragment>
      </Paper>

      <Box sx={{ width: "100%" }}>
        <TableContainer>
          <Table>
            <TableHead className="header-table">
              <TableRow>
                <TableCell>
                  <Controls.CheckComponent
                    value={checkHead}
                    name="CHECK_HEAD"
                    checked={pageMarcados.includes(pagination.page)}
                    onChange={handleCheckPage}
                  />
                </TableCell>
                <TableCell>CÓDIGO</TableCell>
                <TableCell>CATEGORÍA</TableCell>
                <TableCell>SUBCATEGORÍA</TableCell>
                <TableCell>PRODUCTO</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {dataProduct?.length > 0 ? (
                dataProduct.map((row, i) => (
                  <TableRow
                    key={row.ID_PRODUCTO}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    hover
                  >
                    <TableCell>
                      <Controls.CheckComponent
                        checked={productosMarcados.includes(row.ID_PRODUCTO)}
                        onChange={() => handleCheckIdProduct(row)}
                      />
                    </TableCell>
                    <TableCell>{row.CODIGO_PRODUCTO}</TableCell>
                    <TableCell>{row.CATEGORIA}</TableCell>
                    <TableCell>{row.SUB_CATEGORIA}</TableCell>
                    <TableCell>{row.NOMBRE_PRODUCTO}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell p={10} colSpan="5" align="center">
                    Sin resultados
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <br />
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          spacing={3}
        >
          <span>
            <b>({productoAsignados.length})</b>ELEMENTOS SELECCIONADOS
          </span>
          <TablePagination
            component="div"
            count={pagination.total || 1}
            rowsPerPage={pagination.rowsPerPage}
            page={pagination.page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Stack>
      </Box>

      <br />

      <Grid container spacing={2} sx={{ pl: 2 }}>
        <Grid item xs={12} sm={12} lg={12} xl={12} xxl={12}>
          <React.Fragment>
            <Stack
              spacing={3}
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              <Controls.ButtonComponent
                title="Volver"
                icon={ICON.BACK}
                className="button-secondary"
                onClick={closeModal}
                size="small"
              />

              {/* <Controls.ButtonComponent
                title="Seleccionar"
                icon={ICON.CHECK}
                className="button-principal"
                size="small"
                onClick={selectProducts}
              /> */}
            </Stack>
          </React.Fragment>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};

const ButtonBottomComponent = ({ guardarVariante }) => {
  const { push } = useHistory();

  return (
    <Grid container spacing={2} sx={{ pl: 2 }}>
      <Grid item xs={12} sm={12} lg={12} xl={12} xxl={12}>
        <React.Fragment>
          <Stack
            spacing={3}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="Volver"
              icon={ICON.BACK}
              className="button-secondary"
              onClick={() => push("/almacen/productos/productos-admin")}
              size="small"
            />

            <Controls.ButtonComponent
              title="Guardar"
              icon={ICON.SAVE}
              className="button-principal"
              size="small"
              onClick={guardarVariante}
            />
          </Stack>
        </React.Fragment>
      </Grid>
    </Grid>
  );
};
