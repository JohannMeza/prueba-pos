import React, { useEffect, useRef, useState, useContext } from "react";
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
  DialogContent, 
  DialogActions, 
  Typography, 
} from "@mui/material";
import { ICON } from "../../../framework/components/form/icons/Icons";
import Controls from "../../../framework/components/Controls";
import TecladoAlfanumerico from "./TecladoAlfanumerico";
import { useFormTeclado } from "../../../hooks/useFormTeclado";
import TecladoNumerico from "../components/TecladoNumerico";
import {  BootstrapDialog } from "../../../framework/components/form/modal/ModalComponent";
import IconButton from '@mui/material/IconButton';
import { useFormValidation } from "../../../hooks/useFormValidation";
import { useParams } from "react-router";
import { LoadUtil } from "../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../EnvConstants";
import { Context } from "../../../framework/layout/ContainerLayout";
import { MessageUtil } from '../../../util/MessageUtil';
import { ComponentsUtil } from "../../../util/ComponentsUtil";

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
  productos,
  setProductos,
  setProductSelect,
  productSelect,
  actualizarProducto,
  deleteProducto,
  dataCabecera,
  updateCanalVenta,
  sendProductos,
  eliminarMultiProductos,
  precioPedido,
  aplicarDescuento,
  actualizarEstadoPedido,
  isSend,
  pagarPedido,
  desagruparProductos,
  comboSelect,
  setComboSelect
}) {
  const [openModalDelete, setOpenModalDelete] = useState();
  const [openModal, setOpenModal] = useState();
  const [openTeclado, setOpenTeclado] = useState(false);
  const [nameInputNumeric, setNameInputNumeric] = useState('');
  const [form, setForm] = useState({ cantidad: 0, desagrupar: 0}); 
  const [confirmUngroup, setConfirmUngroup] = useState(false);
  
  const [modalEditClient, setModalEditClient] = useState(false);
  const [modalObservaciones, setModalObservaciones] = useState(false);
  const {data, setData, handleInputFormChange, resetForm} = useFormValidation({ OBSERVACION: "" }); 

  const [multiSelectProduct, setMultiSelectProduct] = useState([])

  const addQuantity = () => {
    setOpenTeclado(true);
    setNameInputNumeric("cantidad")
  }

  const handleMultiSelectProduct = (idPedidoProduct) => {
    if (multiSelectProduct.includes(idPedidoProduct)) {
      let arrMultiProduct = multiSelectProduct.filter(el => el !== idPedidoProduct)
      setMultiSelectProduct(arrMultiProduct)
    } else {
      setMultiSelectProduct([
        ...multiSelectProduct,
        idPedidoProduct
      ])
    } 
  }

  const handleClose = () => {
    setConfirmUngroup(false);
  }

  const productUngroup = () => {
    let cantOrigen = productSelect.CANTIDAD;
    let i = 0;
    const newProducts = [];

    while(i < cantOrigen) {
      let newM = productSelect.MODIFICADORES 
        ? JSON.parse(JSON.stringify(productSelect?.MODIFICADORES))
        : null;

      newProducts.push(
        { 
          ID_PRODUCTO: productSelect.ID_PRODUCTO, 
          ID_SUB_CATEGORIA: productSelect.ID_SUB_CATEGORIA,
          NOMBRE: productSelect.NOMBRE,
          MODIFICADORES: newM,
          PRECIO: productSelect.PRECIO_BASE,
          OBSERVACION: productSelect.OBSERVACION || "",
          CANTIDAD: 1 
        }
      );
      i++;
    }

    desagruparProductos(productSelect, newProducts)
  };

  const editClient = () => {
    setModalEditClient(true);
  };

  const handleClickProduct = (el, index) => {
    if (el.ID_TIPO_PRODUCTO_VENTA === 4) {
      if (el.FLG_ENVIADO) {
        handleMultiSelectProduct(el.ID_PEDIDO_PRODUCTO) 
      } else {
        setComboSelect(true)
        setProductSelect({...el, index})
      }
    } else {
      setComboSelect(null)
      if (el.FLG_ENVIADO) {
        handleMultiSelectProduct(el.ID_PEDIDO_PRODUCTO) 
      } else {
        setProductSelect({...el, index})
      }
    }
  }

  //  CARD DE PRODUCTOS - DESCARGA DIRECTA || COMBO
  const ProductoDescargaDirecta = ({el, index}) => {
    return (
      <>
        <TableRow
          sx={{ cursor: "pointer" }}
          className={el.FLG_ENVIADO && multiSelectProduct.includes(el.ID_PEDIDO_PRODUCTO) ? "css-bg-celeste" : ""}
          onClick={() => handleClickProduct(el, index)}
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
              {el.CANTIDAD || "01"}
            </span>
          </TableCell>
          <TableCell sx={{ padding: "5px 16px", width: "120px" }}>
            {el.NOMBRE}
            {el.MODIFICADORES &&
              (typeof el.MODIFICADORES === "string" ? JSON.parse(el.MODIFICADORES) : el.MODIFICADORES).map((modificador, index) => (
                <React.Fragment key={index}>
                  <span key={index}>
                    {modificador.VARIANTES &&
                      modificador.VARIANTES.map((variante, index) => (
                        <React.Fragment key={index}>
                          <br />
                          <span>{modificador.NOMBRE_MODIFI} {variante.NOMBRE} {variante.CANTIDAD} <span style={{ color: "#00930f" }}>+S/{variante.PRECIO || 0}</span></span>
                        </React.Fragment>
                      ))}
                  </span>
                </React.Fragment>
              ))}
            <Typography variant="subtitle2" component="div" sx={{ display: "flex", gap: "3px", alignItems: "center" }} className="css-font-blue-light">{el.OBSERVACION && ICON.INFO}{el.OBSERVACION}</Typography>
          </TableCell>
          <TableCell sx={{ padding: "5px 16px" }}>S/{ComponentsUtil.formatMoney(el.SUB_TOTAL)}</TableCell>
          <TableCell sx={{ padding: "5px 16px" }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              { 
              el.PRECIO_BASE && parseFloat(el.TOTAL) !== parseFloat(el.PRECIO_BASE)
              ? 
                <Box>
                  <Typography variant="subtitle2" component="div" sx={{ textDecoration: "line-through" }}>S/{ComponentsUtil.formatMoney(el.PRECIO_BASE)}</Typography>
                  <Typography variant="subtitle2" component="div" sx={{ color: "red" }}>S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
                </Box>
              : <Typography variant="subtitle2" component="div">S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
              }

              {el.FLG_ENVIADO ? (
                <Controls.ButtonIconComponent icon={ICON.CHECK} />
              ) : (
                <Controls.ButtonIconComponent
                  icon={ICON.DELETE}
                  title="Eliminar"
                  onClick={(e) => deleteProducto(el)}
                />
              )}
            </Stack>
          </TableCell>
        </TableRow>
        {el.CANTIDAD > 1 && 
          <tr>
            <td 
              colSpan={4} 
              className={"table-btn-desagrupar"} 
              onClick={() => {
                setConfirmUngroup(true);
                setProductSelect({...el, index});
              }}
            >
              DESAGRUPAR
            </td>
          </tr>
        } 
      </>
    )
  }

  const ProductoCombo = ({el, index}) => {
    return (
      <>
        <TableRow
          sx={{ cursor: "pointer" }}
          className={el.FLG_ENVIADO && multiSelectProduct.includes(el.ID_PEDIDO_PRODUCTO) ? "css-bg-celeste" : ""}
          onClick={() => handleClickProduct(el, index)}
        >
          <TableCell colSpan={4} sx={{ padding: "5px 16px" }}>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="subtitle2" component="div" sx={{ color: "#00930F" }}>Producto Indispensable</Typography>
              <Typography variant="subtitle2" component="div">{el.NOMBRE}</Typography>
            </Stack>

            <Stack direction="row" spacing={2}>
              <span
                style={{
                  background: "#EBECFF",
                  padding: "8px 10px",
                  borderRadius: "5px",
                  height: "34px"
                }}
                onClick={addQuantity}
              >
                {el.CANTIDAD || "01"}
              </span>
              
              <Box sx={{ width: "100%" }}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Box>
                    <Box>Nombre del Producto</Box>
                    <Box>Nombre del Producto</Box>
                    <Box>Nombre del Producto</Box>
                  </Box>
                  <Stack direction="row" spacing={2}>
                    <Typography variant="subtitle2" component="span">S/{ComponentsUtil.formatMoney(el.SUB_TOTAL)}</Typography>
                    <Typography variant="subtitle2" component="div">S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
                  </Stack>
                </Stack>
              </Box>
            </Stack>
          </TableCell>
        </TableRow>
        {el.CANTIDAD > 1 && 
          <tr>
            <td 
              colSpan={4} 
              className={"table-btn-desagrupar"} 
              onClick={() => {
                setConfirmUngroup(true);
                setProductSelect({...el, index});
              }}
            >
              DESAGRUPAR
            </td>
          </tr>
        } 
      </>
    )
  }

  useEffect(() => {
    if (form.cantidad === 0 || form.cantidad === '0') return 
    let newCant = form.cantidad;

    const productsAddQuantity = productos.map((product, index) => {
      if(index === productSelect.index) 
        return { ...product, CANT: newCant }
       else 
        return { ...product }
    })

    setProductos(productsAddQuantity);
    setProductSelect({ ...productSelect, CANT: newCant })
    setForm({ cantidad: 0, desagrupar: 0})
    actualizarProducto(productSelect, newCant)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.cantidad]); 

  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper sx={{ display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          <Box sx={{ display: multiSelectProduct.length === 0 ? "flex" : "none", flexDirection: "column" }}>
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
                {dataCabecera.ID_PEDIDO}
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
                {ICON.PERSON} {dataCabecera.USUARIO_CREACION}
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
                {dataCabecera.CORRELATIVO}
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
                <small style={{ textAlign: "center" }}>{dataCabecera.FECHA_REGISTRO}</small>

              </Box>
            </Stack>

            <Stack direction="row" justifyContent="space-between" className={"header-table"}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textTransform: "uppercase"
                }}
              >
                {ICON.PERSON} {dataCabecera.NOMBRE_CANAL_VENTA}
              </Box>
              {
                dataCabecera.NOMBRE_CANAL_VENTA === "Salon" &&
                <>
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
                </>
              }
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "auto",
                }}
              >
                <Controls.ButtonComponent title="Editar" icon={ICON.EDIT} onClick={editClient} />
              </Box>
            </Stack>

            <Controls.ButtonComponent
              icon={data.OBSERVACION ? ICON.ASSIGNMENT : ICON.ADD}
              title={data.OBSERVACION ? "OBSERVACIÓN" : "AÑADIR OBSERVACIÓN"}
              className={data.OBSERVACION ? "button-secondary" : "button-blue"}
              onClick={() => setModalObservaciones(true)}
            />
          </Box>

          <Box sx={{ display: multiSelectProduct.length > 0 ? "block css-bg-celeste" : "none" }} className="css-bg-celeste">
              <Typography variant="subtitle1" component="span" sx={{ padding: "0 15px" }}>SELECCIONA PRODUCTO</Typography>
          </Box>

          <TableContainer sx={{ height: 430 }} className="scrollbar-box">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ padding: "5px 16px", width: "20px" }}>Cant.</TableCell>
                  <TableCell sx={{ padding: "5px 16px", width: "160px" }}>Productos</TableCell>
                  <TableCell sx={{ padding: "5px 16px" }}>Subtotal</TableCell>
                  <TableCell sx={{ padding: "5px 16px" }}>Total</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {productos && productos.length > 0 ? (
                  productos.map((el, index) => (
                    <React.Fragment key={index}>
                      {
                        el.ID_TIPO_PRODUCTO_VENTA === 4
                        ? <ProductoCombo el={el} index={index} />
                        : <ProductoDescargaDirecta el={el} index={index} />
                      }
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

          <Stack
            direction="row"
            justifyContent="flex-end"
            alignItems="center"
            sx={{ paddingRight: 3, background: "#EBECFF" }}
          >
            <h2 style={{ margin: "0px" }}>TOTAL: S/{ComponentsUtil.formatMoney(precioPedido.TOTAL) || 0}</h2>
          </Stack>

          <Stack
            direction="row"
            justifyContent="space-between"
            spacing={1}
            sx={{ padding: "5px 0" }}
          >
            <Button variant="outlined" onClick={() => {
              productos.length === 0 ? alert("No tienes productos guardados para aplicar descuento") : setOpenModal(true)
            }}>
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
            {isSend ? (
              <Button
                endIcon={ICON.SEND}
                className="button-principal"
                variant="outlined"
                onClick={pagarPedido}
              >
                PAGAR
              </Button>
            ) : (
              <Button
                endIcon={ICON.SEND}
                className="button-principal"
                variant="outlined"
                onClick={() => (productos.length === 0) ? alert("No tienes productos guardados para que puedas a enviar") : sendProductos()}
              >
                ENVIAR
              </Button>
            )}
          </Stack>

          {openModal && (
            <ModalDSCT openModal={openModal} setOpenModal={setOpenModal} aplicarDescuento={aplicarDescuento} />
          )}

          {openModalDelete && (
            <ModalDelete
              openModalDelete={openModalDelete}
              setOpenModalDelete={setOpenModalDelete}
              multiSelectProduct={multiSelectProduct}
              setMultiSelectProduct={setMultiSelectProduct}
              eliminarMultiProductos={eliminarMultiProductos}
            />
          )}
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

      {confirmUngroup &&
        <ConfirmUngroup 
          handleOpen={confirmUngroup}
          handleClose={handleClose}
          productUngroup={productUngroup}
          actualizarProducto={actualizarProducto}
      />}

      {modalEditClient &&
        <ModalEditClientes
          modalEditClient={modalEditClient}
          setModalEditClient={setModalEditClient}
          dataCabecera={dataCabecera}
          updateCanalVenta={updateCanalVenta}
        />
      }

      {modalObservaciones && 
        <ModalObservacion 
          openModal={modalObservaciones}
          setOpenModal={setModalObservaciones} 
          productSelect={productSelect}
          setProductSelect={setProductSelect}
          data={data}
          setData={setData}
          handleInputFormChange={handleInputFormChange}
        />
      }
    </Grid>
  );
}

const ModalObservacion = ({
  openModal,
  setOpenModal,
  productSelect,
  setProductSelect,
  data,
  setData,
  handleInputFormChange,
}) => {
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
    setData(dataForm)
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

const ConfirmUngroup = ({ handleClose, handleOpen, productUngroup, actualizarProducto }) => {
  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={handleOpen}
        fullWidth={true}
        maxWidth={"sm"}
      >
        <Box style={{ width: '95%', height: '20px', margin: '10px auto', position: 'relative' }} >
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: 'absolute',
              right: '-10px',
              top: '-10px',
              color: "#070942",
            }}
          >
            {ICON.CLOSE}
          </IconButton>
        </Box>
        <DialogContent>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <React.Fragment>
              <Box style={{ textAlign: 'center', margin: 'auto', marginBottom: '20px', width: '434px' }}>
                <Typography style={{ fontSize: '32px', marginBottom: '20px' }} color="initial">¿Deseas desagrupar?</Typography>
                <Typography style={{ fontSize: '24px' }} color="initial">Se crearán tarjetas independientes de cada uno</Typography>
              </Box>
            </React.Fragment>
          </Grid>
          <DialogActions>
            <Stack
              p={1}
              spacing={2}
              width="100%"
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              <Button
                className={"button-secondary"}
                variant="contained"
                onClick={() => {
                  handleClose();
                }}
              >
                CANCELAR
              </Button>
              <Button
                className={"button-blue"}
                style= {{ color: '#070942' }}
                variant="contained"
                onClick={() => {
                  handleClose();
                  productUngroup();
                }}
              >
                Confirmar
              </Button>
            </Stack>
          </DialogActions>
        </DialogContent>  
      </BootstrapDialog>
    </>
  )
};

const ModalDSCT = ({ openModal, setOpenModal, aplicarDescuento }) => {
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
            sx={{ height: 280 }}
            ref={tableRef}
            className="scrollbar-box"
          >
            <Table>
              <TableBody>
                {dataDescuento &&
                  dataDescuento.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell
                        sx={{ padding: "2px 0", position: "relative" }}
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
              onClick={() => {
                aplicarDescuento()
                setOpenModal(false)
              }}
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

const ModalDelete = ({ openModalDelete, setOpenModalDelete, multiSelectProduct, setMultiSelectProduct, eliminarMultiProductos }) => {
  const [openModalMotivo, setOpenModalMotivo] = useState();
  const handleModalMotivo = () => {
    setOpenModalMotivo(true);
  };

  return (
    <Controls.ModalComponent
      handleOpen={openModalDelete}
      handleClose={() => setOpenModalDelete(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        {multiSelectProduct.length === 0
          ? <h3 style={{ textAlign: "center" }}> ¿Desea eliminar toda la orden? </h3>
          : <h3 style={{ textAlign: "center" }}> ¿Desea eliminar {multiSelectProduct.length} {multiSelectProduct.length === 1 ? "producto seleccionado" : "productos seleccionados"}? </h3>
        }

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
            multiSelectProduct={multiSelectProduct}
            eliminarMultiProductos={eliminarMultiProductos}
            setMultiSelectProduct={setMultiSelectProduct}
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
  multiSelectProduct,
  eliminarMultiProductos,
  setMultiSelectProduct
}) => {
  const closeModal = () => {
    setOpenModalDelete(false);
    setOpenModalMotivo(false);
  };

  const {setLoader} = useContext(Context);
  const [form, setForm] = useState({ SEARCH_MOTIVO_DELETE: "" });
  const [dataMotivo, setDataMotivo] = useState([])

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
    name: "[data-motivo]",
    table: useRef(null),
  });

  const eliminarProductos = () => {
    if (Object.entries(dataElementSelect).length === 0) return alert("Selecciona un pedido");
    eliminarMultiProductos(multiSelectProduct, dataElementSelect)
    setMultiSelectProduct([])
    closeModal()
  }

  const getMotivoEliminacion = () => {
    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 77,
      params: { DESCRIPCION: '', ID_TIPO_FILTRO: 2, FLG_ESTADO: 1 },
      fnOk: (resp) => {
        setLoader(false)
        setDataMotivo(resp.dataList)
      }
    });  
  }

  useEffect(() => {
    getMotivoEliminacion()
  }, [])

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
            value={dataForm.SEARCH_MOTIVO_DELETE}
            icon={ICON.SEARCH}
            onClick={() => handleInputTeclado("SEARCH_MOTIVO_DELETE")}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer sx={{ height: 200 }}>
            <Table>
              <TableBody ref={tableRef}>
                {dataMotivo &&
                  dataMotivo.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell 
                        sx={{ padding: "2px", position: "relative" }}
                        onClick={() => {
                          setDataElementSelect(el)
                          if (document.querySelector(`[data-motivo][style]`)) {
                            document.querySelector(`[data-motivo][style]`).removeAttribute("style");
                          }
                      }}>
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          spacing={3}
                          data-motivo
                          className={dataElementSelect && dataElementSelect === el ? "card-azul" : ""}
                          sx={{
                            padding: "5px 15px",
                            border: "solid 1px #ccc",
                            borderRadius: "5px",
                          }}
                        >
                          <span>{el.DESCRIPCION}</span>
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
              onClick={eliminarProductos}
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

const ModalEditClientes = ({ modalEditClient, setModalEditClient, dataCabecera, updateCanalVenta }) => {
  const { setLoader } = useContext(Context);

  const [canal, setCanal] = useState(dataCabecera.ID_CANAL_VENTA);

  const handleChange = ({target}) => {
    setCanal(target.value);
  };

  return(
    <Controls.ModalComponent
      handleOpen={modalEditClient}
      handleClose={() => setModalEditClient(false)}
      maxWidth="xs"
      addClass={"tecladoTitle"}
    >
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="subtitle1" component="b">Selecciona Canal de Venta</Typography>
        </Grid>

        <Grid item xs={12}>
          <Controls.SelectComponent label="Selecione" list={JSON.parse(dataCabecera.LIST_CANAL_VENTA)} onChange={handleChange} value={canal} />
        </Grid>
        
        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="Cancelar"
              className={"button-secondary"}
              onClick={() => setModalEditClient(false)}
            />
            <Controls.ButtonComponent
              title="Confirmar"
              className={"button-principal"}
              onClick={() => {
                updateCanalVenta(canal)
                setModalEditClient(false)
              }}
            />
          </Stack>
        </Grid>
      </Grid>
      <br />
    </Controls.ModalComponent>
  )
}

