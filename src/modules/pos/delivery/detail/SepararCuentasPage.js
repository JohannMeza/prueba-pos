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
import TomaPedido from "../../components/TomaPedido";
import CategorySubcategory from "../../components/CategorySubcategory";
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
import { ComponentsUtil } from "../../../../util/ComponentsUtil";
import { frontPath } from "../../../../constants/path";

export const TomaPedidoPage = memo(() => {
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
  const [cantidadProductsCombo, setCantidadProductsCombo] = useState(0)
  const [modificadorSelect, setModificadorSelect] = useState(null);

  // #### VALORES QUE CAMBIA POR MODULO ####
  const toggleDrawer = () => push(frontPath.DELIVERY_ADMIN);;
  const pagarPedido = () => push(`${frontPath.DELIVERY_PAGOS_PEDIDO}/${dataCabecera.ID_PEDIDO}`);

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
  // #### VALORES QUE CAMBIA POR MODULO ####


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
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 351,
      params: { ID_PEDIDO: id },
      fnOk: (resp) => {
        setDataCabecera({ ...resp.dataObject });
        setPrecioPedido({ SUBTOTAL: resp.dataObject.SUB_TOTAL, TOTAL: resp.dataObject.TOTAL });
        getProductos(resp.dataObject.ID_CANAL_VENTA, resp.dataObject.ID_TIENDA);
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
      }
    });
  };

  useEffect(() => {
    getDataCabecera();
  }, []);

  return (
    <IndexLayout
      footerBar={<FooterComponent idPedido={dataCabecera.ID_PEDIDO} />}
      headerBar={headerBar}
    >
      <Grid container spacing={1} sx={{ height: "85vh" }}>
        

        
      </Grid>
    </IndexLayout>
  );
});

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
