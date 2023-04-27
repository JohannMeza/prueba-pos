import React, { useEffect, useState, useContext, memo } from "react";
import { useHistory } from "react-router-dom";
import {
  Table,
  TableCell,
  Stack,
  TableRow,
  Box,
  Grid,
  ButtonGroup,
  Typography,
  TableContainer,
  TableBody,
  Tab,
} from "@mui/material";
import { useForm } from "../../../../hooks/useForm";
import { Context } from "../../../../framework/layout/ContainerLayout";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../../EnvConstants";
import Controls from "../../../../framework/components/Controls";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import { List_Filtros } from "../../../../constants/combosConstants";
import CardPedidoComponent from "../../../../framework/components/form/card/CardPedidoComponent";
import FooterComponent from "../admin/FooterComponent";
import useAdminContext from "../../../../hooks/useAdminContext";
import { frontPath } from "../../../../constants/path";
import { TabContext, TabList, TabPanel } from "@mui/lab";

export const PedidosDeliveryDetailPage = memo(() => {
  //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
  const { setLoader } = useContext(Context);
  const [form, handleInputChange, reset, setData] = useForm({
    ID_TIPO_LISTADO: 1,
    ID_TIPO_FILTRO: 1,
    NUMERO_CUENTA: "",
    ID_TIPO_ORDEN: 1,
  });
  const [openModal, setOpenModal] = useState(null); // modal
  const [typeTecladoNumerico, setTypeTecladoNumerico] = useState("number"); // typo de teclado numerico o decimal
  const [nameInputNumeric, setNameInputNumeric] = useState(null); // name del input
  const [list, setList] = useState([]);
  const [pedido, setPedidos] = useState([]);
  const [totalPedido, setTotalPedidos] = useState(0);

  const [estadosCanal, setEstadosCanal] = useState({});
  const estacion = JSON.parse(localStorage.getItem("Estacion"));

  const [ value, setValue ] = React.useState('1');
  const [pedidosSelectPadre, setPedidosSelectPadre] = useState([])

  const changeTipoListado = (event, ID_TIPO_LISTADO) => {
    setData({ ...form, ID_TIPO_LISTADO: ID_TIPO_LISTADO });
    getEstadoPedidos(ID_TIPO_LISTADO);
    setValue(ID_TIPO_LISTADO);
  };

  const handleOpenModal = (value, type) => {
    setNameInputNumeric(value); // name del input
    setOpenModal(true); // modal true o false
    setTypeTecladoNumerico(type); // tipo de teclado default es number
  };

  const getEstadoPedidos = (ID = form.ID_TIPO_LISTADO) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 376,
      params: { ID_TIPO_LISTADO: ID, ID_TIENDA: estacion.ID_TIENDA },
      fnOk: (resp) => {
        let hash = {};
        let cantidad = resp.dataObject.CANTIDAD
          ? JSON.parse(resp.dataObject.CANTIDAD)
          : [];
        let estadosAll = resp.dataObject.ESTADOS
          ? JSON.parse(resp.dataObject.ESTADOS)
          : [];
        cantidad.forEach((el) => (hash[el.ID_ESTADO] = el.CANT));

        setEstadosCanal({
          TOTAL: 0,
          ESTADOS: estadosAll,
          CANTIDAD: hash,
        });

        setLoader(false);
      },
    });
  };

  const searchPedidos = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 352,
      params: { ...form, ID_TIENDA: estacion.ID_TIENDA },
      fnOk: (resp) => {
        setLoader(false);
        if (value === "3") {
          let { PEDIDOS_HOY, PEDIDOS_MAÑANA } = resp.dataList[0];
          let total = JSON.parse(PEDIDOS_HOY || '[]').length + JSON.parse(PEDIDOS_MAÑANA || '[]').length
          setPedidos(resp.dataList);
          setTotalPedidos(total);
        } else if (value === "2") {
          let arrPedidos = resp.dataList.map((el) => { return {...el, PEDIDOS_HIJOS: JSON.parse(el.PEDIDOS_HIJOS)} })
          setPedidos(arrPedidos);
          setTotalPedidos(arrPedidos ? arrPedidos.length : 0);
        } else {
          setPedidos(resp.dataList);
          setTotalPedidos(resp.dataList ? resp.dataList.length : 0);
        }
      },
    });
  };

  useEffect(() => {
    searchPedidos();
    getEstadoPedidos();
  }, []);

  useEffect(() => {
    searchPedidos();
  }, [form.ID_TIPO_LISTADO, form.ID_TIPO_ORDEN, form.NUMERO_CUENTA]);

  return (
    <IndexLayout footerBar={<FooterComponent />}>
      <TabContext value={value}>
        <Grid container spacing={2}>
          {/* sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} */}
          <Grid item xs={12}>
            <Box>
              <Grid container spacing={1}>
                <TabList onChange={changeTipoListado}>
                  <Tab label="PEDIDOS" value="1" />
                  <Tab label="SALÓN" value="2" />
                  <Tab label="DIFERIDOS" value="3" />
                </TabList>
                <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
                  <Controls.SelectComponent
                    className="css-bg-white"
                    label=""
                    list={List_Filtros.Vitrina}
                    name="ID_TIPO_ORDEN"
                    primaryItem="ORDENAR POR..."
                    onChange={handleInputChange}
                    value={form.ID_TIPO_ORDEN}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={5} lg={4} xl={4} xxl={4}>
                  <Controls.InputSearchComponent
                    label="Ingresa número de cuenta"
                    name="NUMERO_CUENTA"
                    onChange={handleInputChange}
                    value={form.NUMERO_CUENTA}
                    icon={ICON.SEARCH}
                    onClick={() => handleOpenModal("NUMERO_CUENTA")}
                  />
                </Grid>
              </Grid>
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Stack
              direction="row"
              spacing={2}
              alignItems="center"
              className="color-principal"
              sx={{ padding: "0 20px" }}
            >
              <Box>{totalPedido} pedidos ingresados</Box>

              {Object.entries(estadosCanal).length !== 0 &&
                estadosCanal.ESTADOS &&
                estadosCanal.ESTADOS.map((el, index) => (
                  <Box
                    sx={{ display: "flex", gap: "5px", alignItems: "center" }}
                    key={index}
                  >
                    <Box sx={{ p: 1 }} className={(
                      el.ID_ESTADO === 1 // ORDEN VACIA
                      ? "card-gradient-gris-100" 
                      : el.ID_ESTADO === 2 // ORDEN INCOMPLETA
                      ? "card-secundario-1" 
                      : el.ID_ESTADO === 3 // ORDEN ENVIADA
                      ? "card-principal-turquesa" 
                      : el.ID_ESTADO === 4 // PEDIDO SIN MOVIMIENTO
                      ? "card-auxiliar-rojo-pantone"
                      :  el.ID_ESTADO === 5 // ORDEN CERRADA
                      ? "card-principal-lila"
                      :  el.ID_ESTADO === 6 // ORDEN UNIDAD TRANSFERIDA
                      ? ""
                      : el.ID_ESTADO === 7 // ORDEN ANULADA
                      ? "card-gradient-gris-700"
                      : el.ID_ESTADO === 8 // ORDEN DIFERIDA
                      ? "card-auxiliar-rosa-pantone"
                      : ""
                    )}>
                      {estadosCanal.CANTIDAD[el.ID_ESTADO] || 0}
                    </Box>
                    <Box>{el.DESCRIPCION}</Box>
                  </Box>
                ))}
            </Stack>
          </Grid>

          <Grid item xs={12}>
            <TabPanel value="1">
              <TableListaPedidos value={1} title="Ajuste Diario" data={pedido} searchPedidos={searchPedidos} setPedidosSelectPadre={setPedidosSelectPadre} pedidosSelectPadre={pedidosSelectPadre} />
            </TabPanel>
            <TabPanel value="2">
              <TableListaPedidos value={2} title="Ajuste Diario" data={pedido} searchPedidos={searchPedidos} setPedidosSelectPadre={setPedidosSelectPadre} pedidosSelectPadre={pedidosSelectPadre} />
            </TabPanel>
            <TabPanel value="3">
              <Typography variant="body1" component="span" sx={{ color: "#F45800", display: "flex", alignItems: "center" }}>{ICON.INFO} PEDIDOS DE HOY</Typography>
              <TableListaPedidos value={3} title="Ajuste Diario" data={JSON.parse((pedido && pedido[0]?.PEDIDOS_HOY) || '[]')} searchPedidos={searchPedidos} setPedidosSelectPadre={setPedidosSelectPadre} pedidosSelectPadre={pedidosSelectPadre} />
              <Typography variant="body1" component="span" sx={{ color: "#00011F", display: "flex", alignItems: "center" }}>{ICON.MESSAGE} PEDIDOS</Typography>
              <TableListaPedidos value={3} title="Ajuste Diario" data={JSON.parse((pedido && pedido[0]?.PEDIDOS_MAÑANA) || '[]')} searchPedidos={searchPedidos} setPedidosSelectPadre={setPedidosSelectPadre} pedidosSelectPadre={pedidosSelectPadre} />
            </TabPanel>
          </Grid>
        </Grid>
    </TabContext>
          


        {nameInputNumeric && openModal && (
          <ModalSearchCuenta
            openModalTecladoNumerico={openModal}
            setOpenModalTecladoNumerico={setOpenModal}
            type={typeTecladoNumerico}
            formNumeric={form}
            setFormNumeric={setData}
            nameInputNumeric={nameInputNumeric}
            setNameInputNumeric={setNameInputNumeric}
          />
        )}
    </IndexLayout>
  );
});

const TableListaPedidos = ({title, data, searchPedidos, pedidosSelectPadre, setPedidosSelectPadre, value}) => {
  const { push } = useHistory();
  const { setLoader } = useContext(Context);
  const estacion = JSON.parse(localStorage.getItem("Estacion"));
  const {
    isAdmin,
    closeOptionsAdmin,
    optionsAdmin,
    setDataLocalContext,
    dataLocalContext,
  } = useAdminContext();

  // VARIABLES DE SEPERACION DE CUENTAS
  const [idPedidoSeleccionado, setIdPedidoSeleccionado] = useState(dataLocalContext?.ID_PEDIDO || null);
  const [pedidosSeleccionados, setPedidosSeleccionados] = useState(pedidosSelectPadre);
    
  const _new = () => {
    localStorage.setItem("id", "");
    push(`/almacen/ajuste-diario/ajuste-diario`);
  };

  const update = (id) => {
    localStorage.setItem("id", `${id}`);
    push(`/almacen/ajuste-diario/ajuste-diario/${id}`);
  };

  const togglePedidos = (row) => {
    if (dataLocalContext && (row.ID_PEDIDO === parseInt(dataLocalContext.ID_PEDIDO))) return alert("No puedes seleccionar el mismo pedido");

    if (pedidosSeleccionados[row.ID_PEDIDO]?.FLG_PRINCIPAL && optionsAdmin.UNIR_CUENTA) {
      return alert("No puedes deseleccionar este pedido");
    }
    
    if (pedidosSeleccionados[row.ID_PEDIDO]) {
      delete pedidosSeleccionados[row.ID_PEDIDO];
      return setPedidosSeleccionados({...pedidosSeleccionados});
    }

    if (Object.entries(pedidosSeleccionados).length === 0) {
      setPedidosSeleccionados({ ...pedidosSeleccionados, [row.ID_PEDIDO]: { CORRELATIVO: row.CORRELATIVO, ID_PEDIDO: row.ID_PEDIDO, ID_CANAL_VENTA: row.ID_CANAL_VENTA, FLG_PRINCIPAL: true } });
      setDataLocalContext({
        ID_PEDIDO: optionsAdmin.UNIR_CUENTA ? null : dataLocalContext.ID_PEDIDO,
        PEDIDOS_SELECT: { ...pedidosSeleccionados, [row.ID_PEDIDO]: { CORRELATIVO: row.CORRELATIVO, ID_PEDIDO: row.ID_PEDIDO, ID_CANAL_VENTA: row.ID_CANAL_VENTA, FLG_PRINCIPAL: true } },
      });
    } else {
      setPedidosSeleccionados({ ...pedidosSeleccionados, [row.ID_PEDIDO]: { CORRELATIVO: row.CORRELATIVO, ID_PEDIDO: row.ID_PEDIDO, ID_CANAL_VENTA: row.ID_CANAL_VENTA } });
      setDataLocalContext({
        ID_PEDIDO: optionsAdmin.UNIR_CUENTA ? null : dataLocalContext.ID_PEDIDO,
        PEDIDOS_SELECT: { ...pedidosSeleccionados, [row.ID_PEDIDO]: { CORRELATIVO: row.CORRELATIVO, ID_PEDIDO: row.ID_PEDIDO, ID_CANAL_VENTA: row.ID_CANAL_VENTA } },
      });
    }
  }

  const dirigirPedidos = (row) => {
    if (optionsAdmin.UNIR_CUENTA) {
      if (row.ID_ESTADO === 7) return alert("No puedes agregar pedidos anulados");
      if (row.ID_ESTADO === 5) return alert("No puedes agregar pedidos cerrados");
      (row.CUENTA_INDEPENDIENTE !== false || value !== 2) && togglePedidos(row)
    } else if (optionsAdmin.SEPERACION_CUENTA) {
      if (row.ID_ESTADO === 7) return alert("No puedes agregar pedidos anulados");
      if (row.ID_ESTADO === 5) return alert("No puedes agregar pedidos cerrados");
      (row.CUENTA_INDEPENDIENTE !== false || value !== 2) && togglePedidos(row);
    } else if (optionsAdmin.TRANSFERIR_PRODUCTOS) {
      if (row.ID_ESTADO === 7) return alert("No puedes agregar pedidos anulados");
      if (row.ID_ESTADO === 5) return alert("No puedes agregar pedidos cerrados");
      (row.CUENTA_INDEPENDIENTE !== false || value !== 2) && togglePedidos(row)
    } else {
      if (row.CUENTA_INDEPENDIENTE === false && value === 2) {
        push(`${frontPath.DELIVERY_TOMA_PEDIDO}/${row.CUENTA_PADRE}`);
      } else  if (row.CANCELADO) {
        push(`${frontPath.DELIVERY_PAGOS_PEDIDO}/${row.ID_PEDIDO}`);
      } else if (row.ID_ESTADO === 7) {
        push(`${frontPath.DELIVERY_PEDIDO_ANULADO}/${row.ID_PEDIDO}`);
      } else if (row.ID_ESTADO === 8) {
        push(`${frontPath.DELIVERY_PROGRAMAR_PEDIDO}/${row.ID_PEDIDO}`);
      } else {
        push(`${frontPath.DELIVERY_TOMA_PEDIDO}/${row.ID_PEDIDO}`);
      }
    }
  };

  // LOGICA DE UNIR CUENTAS
  const unirCuentas = () => {
    let arrPedidos = [];
    if (Object.entries(pedidosSeleccionados).length === 0) return;
    
    for (let pedidoSelect in pedidosSeleccionados) {
      if (pedidosSeleccionados[pedidoSelect].FLG_PRINCIPAL) {
        arrPedidos.unshift(pedidosSeleccionados[pedidoSelect])
      } else {
        arrPedidos.push(pedidosSeleccionados[pedidoSelect])
      }
    }
    
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 385,
      params: { 
        PEDIDOS: arrPedidos,
        ID_CANAL_VENTA: estacion.ID_CANAL_VENTA,
        ID_TIENDA: estacion.ID_TIENDA
      },
      fnOk: (resp) => {
        setDataLocalContext(null);
        setPedidosSeleccionados([]);
        searchPedidos();
        closeOptionsAdmin();
        setLoader(false);
      },
    });
  }

  const handleCancelarSelect = () => {
    closeOptionsAdmin();
    setDataLocalContext(null);
    setPedidosSeleccionados([]);
  };

  // LOGICA DE SEPARACION DE CUENTAS
  const agregarSeparacionCuenta = () => {      
    let arrPedidos = [];
    if (Object.entries(pedidosSeleccionados).length === 0) return;
    
    for (let pedidoSelect in pedidosSeleccionados) {
      if (pedidosSeleccionados[pedidoSelect].FLG_PRINCIPAL) {
        arrPedidos.unshift(pedidosSeleccionados[pedidoSelect])
      } else {
        arrPedidos.push(pedidosSeleccionados[pedidoSelect])
      }
    }

    setDataLocalContext({
      ID_PEDIDO: idPedidoSeleccionado,
      PEDIDOS_SELECT: arrPedidos,
    });
    push(`${frontPath.DELIVERY_TOMA_PEDIDO}/${idPedidoSeleccionado}`);
  };

  const cancelarSepararCuentas = () => {
    setPedidosSeleccionados([]);
    setDataLocalContext((value) => { return { ID_PEDIDO: value?.ID_PEDIDO, PEDIDOS_SELECT: [] } });
    push(`${frontPath.DELIVERY_TOMA_PEDIDO}/${idPedidoSeleccionado}`);
  }

  useEffect(() => {
    setPedidosSelectPadre(pedidosSeleccionados)

  }, [pedidosSeleccionados])

  useEffect(() => {
    let objPedidos = {};

    if (dataLocalContext) {
      if (dataLocalContext?.ID_PEDIDO) { // SEPARACION CUENTAS
        dataLocalContext?.PEDIDOS_SELECT?.forEach(pedido => {
          objPedidos = {
            ...objPedidos,
            [pedido.ID_PEDIDO]: pedido
          }
        })
      } else { // UNION DE CUENTAS
        objPedidos = dataLocalContext?.PEDIDOS_SELECT || {};
      }
    }

    setPedidosSeleccionados(objPedidos)
  }, [])

  return (
    <>
      <Box
        sx={{
          width: "100%",
          overflow: "auto",
          maxHeight:
            optionsAdmin.UNIR_CUENTA || optionsAdmin.SEPERACION_CUENTA || optionsAdmin.TRANSFERIR_PRODUCTOS
              ? "380px"
              : "520px",
        }}
        className="scrollbar-box"
      >
        {data?.length > 0 ? (
          data.map((row, i) => (
            <Box
              sx={{ 
                padding: "5px", 
                pb: 1, 
                cursor: 'pointer', 
                display: "flex",
                alignItems: "flex-end",
                flexDirection: "column",
                gap: "15px"
              }} 
              key={i}
              onClick={() => dirigirPedidos(row)}
            >
              <CardPedidoComponent
                idx={i}
                row={row}
                pedidosSeleccionados={pedidosSeleccionados}
                sx={{width: row.CUENTA_INDEPENDIENTE === false && value === 2 ? "95%" : "100%"}}
                value={value}
              />

              {
                row?.PEDIDOS_HIJOS?.map((row, index) => (
                  <CardPedidoComponent
                    key={index}
                    idx={i}
                    row={row}
                    pedidosSeleccionados={pedidosSeleccionados}
                    sx={{width: row.CUENTA_INDEPENDIENTE === false && value === 2 ? "95%" : "100%"}}
                    value={value}
                  />
                ))
              }
            </Box>
          ))
        ) : (
          <TableContainer>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell p={10} colSpan={12} align="center">
                    No existen resultados en la búsqueda realizada
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>

      {optionsAdmin.UNIR_CUENTA && (
        <Stack
          direction="row"
          alignItems="stretch"
          spacing={2}
          sx={{ padding: "5px", paddingBottom: 1, height: "140px" }}
        >
          <Box
            sx={{ width: "70%", overflow: "auto" }}
            className="card-celeste-claro"
          >
            <Typography variant="h6" sx={{ padding: "10px" }} component="span">
              CUENTAS A UNIR
            </Typography>
            <Box>
              {Object.keys(pedidosSeleccionados).map((nroPedido, index) => (
                <Controls.ButtonComponent
                  title={pedidosSeleccionados[nroPedido].CORRELATIVO}
                  key={index}
                  className={pedidosSeleccionados[nroPedido]?.FLG_PRINCIPAL === true ? "card-azul" : "button-secondary"}
                  sx={{ margin: "5px" }}
                />
              ))}
            </Box>
          </Box>
          <Stack
            direction="column"
            spacing={2}
            justifyContent="center"
            alignItems="center"
            sx={{ width: "30%" }}
          >
            <Controls.ButtonComponent
              title="Confirmar"
              className={"button-principal"}
              onClick={unirCuentas}
            />
            <Controls.ButtonComponent
              title="Cancelar"
              onClick={handleCancelarSelect}
              className={"button-secondary"}
            />
          </Stack>
        </Stack>
      )}

      {optionsAdmin.SEPERACION_CUENTA && (
        <Stack
          direction="row"
          alignItems="stretch"
          spacing={2}
          sx={{ padding: "5px", paddingBottom: 1, height: "140px" }}
        >
          <Box
            sx={{ width: "70%", overflow: "auto" }}
            className="card-celeste-claro"
          >
            <Typography variant="h6" sx={{ padding: "10px" }} component="span">
              SELECCIONAR CUENTAS
            </Typography>
            <Box>
              {Object.keys(pedidosSeleccionados).map((nroPedido, index) => (
                <Controls.ButtonComponent
                  title={pedidosSeleccionados[nroPedido].CORRELATIVO}
                  key={index}
                  className="button-secondary"
                  sx={{ margin: "5px" }}
                />
              ))}
            </Box>
          </Box>
          <Stack
            direction="column"
            spacing={2}
            justifyContent="center"
            alignItems="center"
            sx={{ width: "30%" }}
          >
            <Controls.ButtonComponent
              title="Confirmar"
              className={"button-principal"}
              onClick={agregarSeparacionCuenta}
            />
            <Controls.ButtonComponent
              title="Cancelar"
              onClick={cancelarSepararCuentas}
              className={"button-secondary"}
            />
          </Stack>
        </Stack>
      )}

      {optionsAdmin.TRANSFERIR_PRODUCTOS && (
        <Stack
          direction="row"
          alignItems="stretch"
          spacing={2}
          sx={{ padding: "5px", paddingBottom: 1, height: "140px" }}
        >
          <Box
            sx={{ width: "70%", overflow: "auto" }}
            className="card-celeste-claro"
          >
            <Typography variant="h6" sx={{ padding: "10px" }} component="span">
              SELECCIONA CUENTAS PARA REALIZAR TRANSFERENCIAS
            </Typography>
            <Box>
            {Object.keys(pedidosSeleccionados).map((nroPedido, index) => (
                <Controls.ButtonComponent
                  title={pedidosSeleccionados[nroPedido].CORRELATIVO}
                  key={index}
                  className="button-secondary"
                  sx={{ margin: "5px" }}
                />
              ))}
            </Box>
          </Box>
          <Stack
            direction="column"
            spacing={2}
            justifyContent="center"
            alignItems="center"
            sx={{ width: "30%" }}
          >
            <Controls.ButtonComponent
              title="Confirmar"
              className={"button-principal"}
              onClick={agregarSeparacionCuenta}
            />
            <Controls.ButtonComponent
              title="Cancelar"
              onClick={cancelarSepararCuentas}
              className={"button-secondary"}
            />
          </Stack>
        </Stack>
      )}
    </>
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
];

const ModalSearchCuenta = ({
  openModalTecladoNumerico: openModal,
  setOpenModalTecladoNumerico: setOpenModal,
  type = "number",
  formNumeric,
  setFormNumeric,
  nameInputNumeric,
  setNameInputNumeric,
}) => {
  const [enteredNumber, setEnteredNumber] = useState();
  const actionTeclas = (value, number) => {
    if (value === "NUMBER") {
      if (type === "number") {
        let numeroEntero = enteredNumber;
        setEnteredNumber(numeroEntero.toString() + number);
      }

      if (type === "decimal") {
        const unirTodosNumeros = enteredNumber.split(".").join("") + number;
        let separarNumerosBeforePoint = unirTodosNumeros.split("");

        if (separarNumerosBeforePoint[0] === "0") {
          separarNumerosBeforePoint = separarNumerosBeforePoint
            .slice(1, unirTodosNumeros.split("").length - 2)
            .join("");
        } else {
          separarNumerosBeforePoint = separarNumerosBeforePoint
            .slice(0, unirTodosNumeros.split("").length - 2)
            .join("");
        }

        let separarNumerosAfterPoint = unirTodosNumeros
          .split("")
          .slice(
            unirTodosNumeros.split("").length - 2,
            unirTodosNumeros.split("").length
          )
          .join("");
        let numeroFinal =
          separarNumerosBeforePoint + "." + separarNumerosAfterPoint;

        setEnteredNumber(numeroFinal);
      }
    }
  };

  const handleDelete = () => {
    if (type === "number") {
      const arrNumbers = enteredNumber.toString().split("");
      arrNumbers.splice(-1, 1);
      setEnteredNumber(arrNumbers.join("") || "");
    }

    if (type === "decimal") {
      const unirTodosNumeros = enteredNumber.split(".").join("");
      let longTotal = unirTodosNumeros.split("").length;
      let separarNumerosBeforePoint =
        unirTodosNumeros
          .split("")
          .slice(0, longTotal - 3)
          .join("") || "0";

      let separarNumerosAfterPoint = unirTodosNumeros
        .split("")
        .slice(longTotal - 3, longTotal);
      separarNumerosAfterPoint.pop();
      let numeroFinal =
        separarNumerosBeforePoint + "." + separarNumerosAfterPoint.join("");

      setEnteredNumber(numeroFinal);
    }
  };

  const handleClickOperation = (value) => {
    if (type === "number") {
      if (parseInt(enteredNumber) === 0 && value === -1) return;
      setEnteredNumber(parseInt(enteredNumber) + value);
    }

    if (type === "decimal") {
      if (parseInt(enteredNumber) === 0 && value === -1) return;
      setEnteredNumber((parseFloat(enteredNumber) + value).toFixed(2));
    }
  };

  const closeModal = () => {
    setOpenModal(false);
    setNameInputNumeric(false);
    if (type === "number") {
      setEnteredNumber("0");
    }

    if (type === "decimal") {
      setEnteredNumber("0.00");
    }
  };

  const handleEnter = () => {
    setOpenModal(false);
    setNameInputNumeric(false);
    setFormNumeric({ ...formNumeric, [nameInputNumeric]: enteredNumber });
  };

  useEffect(() => {
    if (type === "number") {
      setEnteredNumber("0");
    }

    if (type === "decimal") {
      setEnteredNumber("0.00");
    }
  }, []);

  useEffect(() => {
    setEnteredNumber(formNumeric[nameInputNumeric]);
  }, [nameInputNumeric]);

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={closeModal}
      maxWidth="xs"
      title={"Ingresa Número de cuenta"}
    >
      <Controls.InputComponent
        value={enteredNumber}
        type="number"
        name="NUMERO_CUENTA"
        label="Número de cuenta"
      />

      <div className="tecladoNumerico">
        <div
          className="teclado__delete tecladoNumerico__button"
          onClick={handleDelete}
        >
          <span>{ICON.BACKSPACE}</span>
        </div>

        <div className="teclado__numeros__proceso_pago">
          {numbers &&
            numbers.map((el) => (
              <div
                key={`number_${el.value}`}
                onClick={() => actionTeclas(el.id, el.value)}
                className="tecladoNumerico__button"
              >
                {el.value}
              </div>
            ))}
        </div>

        <div
          className="teclado__enter tecladoNumerico__button"
          onClick={handleEnter}
        >
          <span>ENTER </span>
          <span>{ICON.ENTER}</span>
        </div>
      </div>
    </Controls.ModalComponent>
  );
};
