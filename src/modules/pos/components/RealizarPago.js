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
  Typography, 
} from "@mui/material";
import { ICON } from "../../../framework/components/form/icons/Icons";
import Controls from "../../../framework/components/Controls";
import TecladoAlfanumerico from "./TecladoAlfanumerico";
import { useFormTeclado } from "../../../hooks/useFormTeclado";
import { useFormValidation } from "../../../hooks/useFormValidation";
import { ComponentsUtil } from "../../../util/ComponentsUtil";

export default function TomaPedido({productos, dataCabecera, precioPedido, actualizarPedido, vistaNotaCredito = true, disabled = false}) {  
  const [modalEditClient, setModalEditClient] = useState(false);
  const [modalObservaciones, setModalObservaciones] = useState(false);
  const {data, setData, handleInputFormChange} = useFormValidation({ OBSERVACION: "" }); 

  const ProductoDescargaDirecta = ({el, index}) => {
    return (
      <TableRow sx={{ cursor: "pointer" }}>
        <TableCell sx={{ padding: "5px 16px" }}>
          <span
            style={{
              background: "#EBECFF",
              padding: "8px 10px",
              borderRadius: "5px",
            }}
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
                        <span>{modificador.NOMBRE_MODIFI} {variante.NOMBRE} {variante.TIPO === "VARIANTE" && variante.CANTIDAD} <span style={{ color: "#00930f" }}>{(variante.PRECIO !== undefined && variante.PRECIO !== null) && `+S/${variante.PRECIO}`}</span></span>
                      </React.Fragment>
                    ))}
                </span>
              </React.Fragment>
            ))}
          <Typography variant="subtitle2" component="div" sx={{ display: "flex", gap: "3px", alignItems: "center" }} className="css-font-blue-light">{el.OBSERVACION && ICON.INFO}{el.OBSERVACION}</Typography>
        </TableCell>
        <TableCell sx={{ padding: "5px 16px" }}>S/{ComponentsUtil.formatMoney(el.SUB_TOTAL)}</TableCell>
        <TableCell sx={{ padding: "5px 16px" }}>
          {vistaNotaCredito ? (
            <Stack direction="row" alignItems="center" spacing={2}>
              { 
              el.PRECIO_BASE && parseFloat(el.TOTAL) !== parseFloat(el.PRECIO_BASE)
              ? 
                <Box sx={{ width: "80px" }}>
                  <Typography variant="subtitle2" component="div" sx={{ textDecoration: "line-through" }}>S/{ComponentsUtil.formatMoney(el.PRECIO_BASE)}</Typography>
                  <Typography variant="subtitle2" component="div" sx={{ color: "red" }}>S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
                </Box>
              : <Typography sx={{ width: "80px" }} variant="subtitle2" component="div">S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
              }

              {el.FLG_ENVIADO ? (
                <Controls.ButtonIconComponent icon={ICON.CHECK} />
              ) : (
                <Controls.ButtonIconComponent
                  icon={ICON.DELETE}
                  title="Eliminar"
                />
              )}
            </Stack>
          ) : (
            <Stack direction="row" alignItems="center" spacing={2} style={{padding: '5px 0'}}>
              { 
              el.PRECIO_BASE && parseFloat(el.TOTAL) !== parseFloat(el.PRECIO_BASE)
              ? 
                <Box>
                  <Typography variant="subtitle2" component="div" sx={{ textDecoration: "line-through" }}>S/{ComponentsUtil.formatMoney(el.PRECIO_BASE)}</Typography>
                  <Typography variant="subtitle2" component="div" sx={{ color: "red" }}>S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
                </Box>
              : <Typography variant="subtitle2" component="div">S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
              }
            </Stack>
          )}
        </TableCell>
      </TableRow>
    )
  }

  const ProductoCombo = ({el, index}) => {
    return (
      <TableRow sx={{ cursor: "pointer" }}>
        <TableCell sx={{ padding: "5px 16px" }}>
          <span
            style={{
              background: "#EBECFF",
              padding: "8px 10px",
              borderRadius: "5px",
            }}
          >
            {el.CANTIDAD || "01"}
          </span>
        </TableCell>
        <TableCell sx={{ padding: "5px 16px", width: "120px" }}>
          <Typography variant="subtitle2" component="div" sx={{ color: "#00930F" }}>Producto Combo</Typography>
          {el.NOMBRE}
          <Typography variant="subtitle2" component="div" sx={{ display: "flex", gap: "3px", alignItems: "center" }} className="css-font-blue-light">{el.OBSERVACION && ICON.INFO}{el.OBSERVACION}</Typography>
        </TableCell>
        <TableCell sx={{ padding: "5px 16px" }}>S/{ComponentsUtil.formatMoney(el.SUB_TOTAL)}</TableCell>
        <TableCell sx={{ padding: "5px 16px" }}>
        {vistaNotaCredito ? (
          <Stack direction="row" alignItems="center" spacing={2}>
            { 
            el.PRECIO_BASE && parseFloat(el.TOTAL) !== parseFloat(el.PRECIO_BASE)
            ? 
              <Box sx={{ width: "80px" }}>
                <Typography variant="subtitle2" component="div" sx={{ textDecoration: "line-through" }}>S/{ComponentsUtil.formatMoney(el.PRECIO_BASE)}</Typography>
                <Typography variant="subtitle2" component="div" sx={{ color: "red" }}>S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
              </Box>
            : <Typography sx={{ width: "80px" }} variant="subtitle2" component="div">S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
            }

            {el.FLG_ENVIADO ? (
              <Controls.ButtonIconComponent icon={ICON.CHECK} />
            ) : (
              <Controls.ButtonIconComponent
                icon={ICON.DELETE}
                title="Eliminar"
              />
            )}
          </Stack>
        ) : (
          <Stack direction="row" alignItems="center" spacing={2} style={{padding: '5px 0'}}>
            { 
            el.PRECIO_BASE && parseFloat(el.TOTAL) !== parseFloat(el.PRECIO_BASE)
            ? 
              <Box sx={{ width: "80px" }}>
                <Typography variant="subtitle2" component="div" sx={{ textDecoration: "line-through" }}>S/{ComponentsUtil.formatMoney(el.PRECIO_BASE)}</Typography>
                <Typography variant="subtitle2" component="div" sx={{ color: "red" }}>S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
              </Box>
            : <Typography sx={{ width: "80px" }} variant="subtitle2" component="div">S/{ComponentsUtil.formatMoney(el.TOTAL)}</Typography>
            }
          </Stack>
        )}
          
        </TableCell>
      </TableRow>
    )
  }

  const editClient = () => setModalEditClient(true)

  useEffect(() => {
    dataCabecera?.OBSERVACION && setData({OBSERVACION: dataCabecera?.OBSERVACION || ""})
  }, [dataCabecera]); 

  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper sx={{ display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          <Box sx={{ display: "flex", flexDirection: "column" }}>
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
                {dataCabecera?.ID_PEDIDO}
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
                {ICON.PERSON} {dataCabecera?.USUARIO_CREACION}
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
                {dataCabecera?.CORRELATIVO}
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
                <small style={{ textAlign: "center" }}>{dataCabecera?.FECHA_REGISTRO}</small>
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
                {ICON.PERSON} {dataCabecera?.NOMBRE_CANAL_VENTA}
              </Box>
              {
                dataCabecera?.NOMBRE_CANAL_VENTA === "Salon" &&
                <>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "100%",
                    }}
                  >
                    {ICON.TIMER_OUTLINE} {dataCabecera?.TIEMPO || ''}
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "100%",
                    }}
                  >
                    {ICON.GROUP} {dataCabecera?.COMENSALES || ''}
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
                <Controls.ButtonComponent title="Editar" icon={ICON.EDIT} onClick={editClient} disabled={disabled} />
              </Box>
            </Stack>

            <Controls.ButtonComponent
              icon={data.OBSERVACION ? ICON.ASSIGNMENT : ICON.ADD}
              title={data.OBSERVACION ? "OBSERVACIÓN" : "AÑADIR OBSERVACIÓN"}
              className={data.OBSERVACION ? "button-secondary" : "button-blue"}
              onClick={() => setModalObservaciones(true)}
              disabled={disabled}
            />
          </Box>

          <TableContainer sx={{ height: 450 }} className="scrollbar-box">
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
            direction="column"
            justifyContent="space-between"
            spacing={2}
            sx={{ background: "#EBECFF" }}
          >
            <Stack direction="row" justifyContent="flex-end" spacing={3} sx={{ padding: "0 5px" }}>
              <span>SUB TOTAL: </span>
              <span>S/{ComponentsUtil.formatMoney(precioPedido?.SUBTOTAL || 0)}</span>
            </Stack>
            <Stack direction="row" justifyContent="flex-end" spacing={3} sx={{ padding: "0 5px" }}>
              <span>IGV: </span>
              <span>S/{ComponentsUtil.formatMoney(precioPedido?.IGV || 0)}</span>
            </Stack>
            <Stack direction="row" justifyContent="space-between" spacing={3} sx={{ padding: "0 5px" }}>
              <div>
                <span><b>ITEMS:</b> {dataCabecera?.CANTIDAD_ITEMS}</span>
              </div>

              <div>
                <span><b>TOTAL:</b> </span>
                <span><b>{ComponentsUtil.formatMoney(precioPedido?.TOTAL || 0 )}</b></span>
              </div>
            </Stack>
          </Stack>
        </React.Fragment>
      </Paper>

      {modalEditClient &&
        <ModalEditClientes
          modalEditClient={modalEditClient}
          setModalEditClient={setModalEditClient}
          dataCabecera={dataCabecera}
        />
      }

      {modalObservaciones && 
        <ModalObservacion 
          openModal={modalObservaciones}
          setOpenModal={setModalObservaciones} 
          data={data}
          setData={setData}
          handleInputFormChange={handleInputFormChange}
          actualizarPedido={actualizarPedido}
          dataCabecera={dataCabecera}
        />
      }
    </Grid>
  );
}

const ModalObservacion = ({
  openModal,
  setOpenModal,
  data,
  setData,
  handleInputFormChange,
  actualizarPedido,
  dataCabecera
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
    dataCabecera.OBSERVACION = dataForm.OBSERVACION
    actualizarPedido(dataCabecera)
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

const ModalEditClientes = ({ modalEditClient, setModalEditClient, dataCabecera }) => {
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
              onClick={() => setModalEditClient(false)}
            />
          </Stack>
        </Grid>
      </Grid>
      <br />
    </Controls.ModalComponent>
  )
}