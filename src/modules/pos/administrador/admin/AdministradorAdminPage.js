import React, { memo, useState } from "react";
import { Paper, Box, Grid, Stack, TableContainer, Table, TableHead, TableBody, TableRow, TableCell, Button } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import Controls from "../../../../framework/components/Controls";

const dataInitialObservacion = [
  {cant: "000", productos: "Nombre del producto nombre del producto", subtotal: 125.25, total: 180},
  {cant: "000", productos: "Nombre del producto nombre del producto", subtotal: 125.25, total: 180},
  {cant: "000", productos: "Nombre del producto nombre del producto", subtotal: 125.25, total: 180},
  {cant: "000", productos: "Nombre del producto nombre del producto", subtotal: 125.25, total: 180},
  {cant: "000", productos: "Nombre del producto nombre del producto", subtotal: 125.25, total: 180},
  {cant: "000", productos: "Nombre del producto nombre del producto", subtotal: 125.25, total: 180},
  {cant: "000", productos: "Nombre del producto nombre del producto", subtotal: 125.25, total: 180},
  {cant: "000", productos: "Nombre del producto nombre del producto", subtotal: 125.25, total: 180},
  {cant: "000", productos: "Nombre del producto nombre del producto", subtotal: 125.25, total: 180},
  {cant: "000", productos: "Nombre del producto nombre del producto", subtotal: 125.25, total: 180},
]

const dataDescuento = [
  { nombre: "Nombre del descuento, Nombre del descuento", dsct: "0000%" },
  { nombre: "Nombre del descuento, Nombre del descuento", dsct: "0000%" },
  { nombre: "Nombre del descuento, Nombre del descuento", dsct: "0000%" },
  { nombre: "Nombre del descuento, Nombre del descuento", dsct: "0000%" },
  { nombre: "Nombre del descuento, Nombre del descuento", dsct: "S/. 0000%" },
  { nombre: "Nombre del descuento, Nombre del descuento", dsct: "S/. 0000%" },
  { nombre: "Nombre del descuento, Nombre del descuento", dsct: "S/. 0000%" },
]

export const AdministradorAdminPage = memo(() => {  
  const [openModal, setOpenModal] = useState();
  const [openModalDelete, setOpenModalDelete] = useState();
  const [isSend, setIsSend] = useState(null)

  const send = () => {
    setIsSend(true)
  }

  return (
    <IndexLayout>
      <Grid container>
        <Grid item xs={6} sx={{ height: "80vh" }}>
          <Paper sx={{ display: "flex", flexDirection: "column" }}>
            <React.Fragment>
              <Stack direction="row" alignItems="stretch" justifyContent="space-between">
                <Box sx={{ border: 1, display: "flex", alignItems:"center", justifyContent:"center", width: "20%" }}>000</Box>
                <Box sx={{ border: 1, display: "flex", alignItems:"center", justifyContent:"center", width: "100%" }}>{ICON.PERSON} USER NAME USER</Box>
                <Box sx={{ border: 1, display: "flex", alignItems:"center", justifyContent:"center", width: "70%" }}>N° 1025551154</Box>
                <Box sx={{ border: 1, display: "flex", alignItems:"center", justifyContent:"center", width: "50%" }}>DD/MM/AA</Box>
              </Stack>
              
              <Stack direction="row" className={"header-table"}>
                <Box sx={{ display: "flex", alignItems:"center", justifyContent:"center", width: "50%" }}>{ICON.PERSON} SALÓN</Box>
                <Box sx={{ display: "flex", alignItems:"center", justifyContent:"center", width: "100%" }}>{ICON.PERSON} 01 Hr 30 min</Box>
                <Box sx={{ display: "flex", alignItems:"center", justifyContent:"center", width: "100%" }}>{ICON.PERSON} N° 1025551154</Box>
                <Box sx={{ display: "flex", alignItems:"center", justifyContent:"center", width: "auto" }}>
                  <Controls.ButtonComponent
                    title="Editar"
                    icon={ICON.EDIT}
                  />
                </Box>
              </Stack>

              <Controls.ButtonComponent 
                icon={ICON.ADD}
                title="AÑADIR OBSERVACIÓN"
                className="button-blue"
              />

              <TableContainer sx={{ height: 450 }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Cant.</TableCell>
                      <TableCell>Productos</TableCell>
                      <TableCell>Subtotal</TableCell>
                      <TableCell>Total</TableCell>
                      {/* <TableCell>
                        <Stack direction="column" justifyContent="center">
                          {ICON.KEY_UP}
                          {ICON.KEY_DOWN}
                        </Stack>
                      </TableCell> */}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {
                      dataInitialObservacion.length > 0 ?  
                      dataInitialObservacion.map((el, index) => 
                        <TableRow key={index}>
                          <TableCell sx={{ padding: "5px 16px" }}>{el.cant}</TableCell>
                          <TableCell sx={{ padding: "5px 16px" }}>{el.productos}</TableCell>
                          <TableCell sx={{ padding: "5px 16px" }}>S/.{el.subtotal}</TableCell>
                          <TableCell sx={{ padding: "5px 16px" }}>
                            <Stack direction="row" alignItems="center" spacing={2}>
                              <span>S/.{el.total}</span>
                              {isSend 
                              ? <Controls.ButtonIconComponent icon={ICON.CHECK} />
                              : <Controls.ButtonIconComponent icon={ICON.DELETE} title="Eliminar" />
                              }
                            </Stack>
                          </TableCell>
                        </TableRow>
                      )
                      : 
                         <TableRow>
                          <TableCell align="center" colSpan={4} sx={{ padding: "5px 16px" }}>Selecciona los productos que deseen tus clientes</TableCell>
                        </TableRow>
                    }
                  </TableBody>
                </Table>
              </TableContainer>

              <Stack direction="row" justifyContent="flex-end" alignItems="center" sx={{ paddingRight: 3 }}>
                <h2 style={{ margin: "0px" }}>TOTAL: S/. 000.00</h2>
              </Stack>

              <Stack direction="row" justifyContent="space-between" spacing={3}>
                <Controls.ButtonComponent title="DSCTO" icon={ICON.PERSON} onClick={() => setOpenModal(true)} />
                <Controls.ButtonComponent title="CUENTA" icon={ICON.PRINT} />
                <Controls.ButtonComponent title="ELIMINAR" icon={ICON.DELETE} onClick={() => setOpenModalDelete(true)} />
                <Button endIcon={ICON.SEND} className="button-principal" variant="outlined" onClick={send}>ENVIAR</Button>
              </Stack>

              {openModal && 
                <ModalDSCT 
                  openModal={openModal}
                  setOpenModal={setOpenModal}
                />
              }

              {openModalDelete && 
                <ModalDelete 
                  openModalDelete={openModalDelete}
                  setOpenModalDelete={setOpenModalDelete}
                />
              }
            </React.Fragment>
          </Paper>
        </Grid>
        <Grid item xs={6}>
          <Paper
            sx={{ display: "flex", flexDirection: "column" }}
          >
            <React.Fragment>
              <Box>
                <Controls.InputSearchComponent label="Ingresa Texto de Búsqueda" name="TEXTO_BUSQUEDA" icon={ICON.SEARCH}/>
              </Box>
              <Box>
                <Stack direction="row" sx={{ flexWrap: "wrap"}}>
                  <Box className="styleBox styleBoxGrupo">GRUPO</Box>
                  <Box className="styleBox styleBoxGrupo">GRUPO</Box>
                  <Box className="styleBox styleBoxGrupo">GRUPO</Box>
                  <Box className="styleBox styleBoxGrupo">GRUPO</Box>
                  <Box className="styleBox styleBoxGrupo">GRUPO</Box>
                  <Box className="styleBox styleBoxGrupo">GRUPO</Box>
                  <Box className="styleBox styleBoxGrupo">GRUPO</Box>
                  <Box className="styleBox styleBoxGrupo">GRUPO</Box>
                  <Box className="styleBox styleBoxGrupo">GRUPO</Box>
                  <Box className="styleBox styleBoxGrupo">GRUPO</Box>
                </Stack>
              </Box>
              <hr />
              <Box>
                <Stack direction="row" sx={{ flexWrap: "wrap"}}>
                  <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
                  <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
                  <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
                  <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
                  <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
                  <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
                  <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
                  <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
                  <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
                  <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
                </Stack>
              </Box>
              <hr />
              <Box>
                <Stack direction="row" sx={{ flexWrap: "wrap"}}>
                  <Box className="styleBox">PRODUCTO</Box>
                  <Box className="styleBox">PRODUCTO</Box>
                  <Box className="styleBox">PRODUCTO</Box>
                  <Box className="styleBox">PRODUCTO</Box>
                  <Box className="styleBox">PRODUCTO</Box>
                  <Box className="styleBox">PRODUCTO</Box>
                  <Box className="styleBox">PRODUCTO</Box>
                  <Box className="styleBox">PRODUCTO</Box>
                  <Box className="styleBox">PRODUCTO</Box>
                  <Box className="styleBox">PRODUCTO</Box>
                  <Box className="styleBox">PRODUCTO</Box>
                  <Box className="styleBox">PRODUCTO</Box>
                  <Box className="styleBox">PRODUCTO</Box>
                  <Box className="styleBox">PRODUCTO</Box>
                  <Box className="styleBox">PRODUCTO</Box>
                </Stack>
              </Box>
            </React.Fragment>
          </Paper>
        </Grid>
      </Grid>
    </IndexLayout>
  );
});

export default AdministradorAdminPage;


const ModalDSCT = ({ openModal, setOpenModal }) => {
  const ToolTipText = 'Aquí mostraremos una breve descripción que complemente la idea del descuento, deberá ser muy breve';
  
  return (
  <Controls.ModalComponent
    handleOpen={openModal}
    handleClose={() => setOpenModal(false)}
    maxWidth="lg" 
  >
    <Grid container spacing={2} direction="row" justifyContent="center">
      <Grid item xs={6}>
        <h2 style={{ textAlign: "center" }}>INGRESA DESCUENTO</h2>
        <Controls.InputSearchComponent label="Ingresa Texto de Búsqueda" name="TEXTO_BUSQUEDA" icon={ICON.SEARCH}/>
      </Grid>

      <br />
      <br />

      <Grid item xs={12}>
        <TableContainer sx={{ height: 200 }}>
          <Table>
            <TableBody>
              { dataDescuento && 
                dataDescuento.map((el, index) => 
                  <TableRow key={index}>
                    <TableCell sx={{ padding: "5px 0" }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={3} sx={{ padding: "5px 15px", border: "solid 1px #ccc", borderRadius: "5px" }}>
                        <span>{el.nombre}</span>

                        <Stack direction="row" alignItems="center" spacing={3}>
                          <Box>{el.dsct}</Box>
                          <Controls.ButtonIconComponent icon={ICON.INFO} title={ToolTipText} />
                        </Stack>
                      </Stack>
                    </TableCell>
                  </TableRow>
              )}

            </TableBody>
          </Table>
        </TableContainer>
      </Grid>

      <br/>

      <Grid item xs={12}>
        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
          <Controls.ButtonComponent title="CANCELAR" className={"button-secondary"} onClick={() => setOpenModal(false)} />
          <Controls.ButtonComponent title="CONFIRMAR" className={"button-principal"} />
        </Stack>
      </Grid>
    </Grid>

    <TecladoVirtual />
  </Controls.ModalComponent>
  )
}

const ModalDelete = ({ openModalDelete, setOpenModalDelete }) => {
  const [openModalMotivo, setOpenModalMotivo] = useState()
  const handleModalMotivo = () => {
    // setOpenModalDelete(false)
    setOpenModalMotivo(true)
  }

  return (
    <Controls.ModalComponent
      handleOpen={openModalDelete}
      handleClose={() => setOpenModalDelete(false)}
      maxWidth="xs" 
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
         <h3 style={{ textAlign: "center" }}>¿Desea eliminar los 5 productos seleccionados?</h3>
        
        <Grid item xs={12}>
          <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
            <Controls.ButtonComponent title="CANCELAR" className={"button-secondary"} onClick={() => setOpenModalDelete(false)} />
            <Controls.ButtonComponent title="CONFIRMAR" className={"button-principal"} onClick={handleModalMotivo} />
          </Stack>
        </Grid>

        {openModalMotivo && 
          <ModalDeleteMotivo
            openModalDelete={openModalDelete}
            setOpenModalDelete={setOpenModalDelete}
            openModalMotivo={openModalMotivo}
            setOpenModalMotivo={setOpenModalMotivo}
          />
        }
      </Grid>
    </Controls.ModalComponent>
  )
}

const ModalDeleteMotivo = ({ openModalDelete, setOpenModalDelete, openModalMotivo, setOpenModalMotivo }) => {
  const closeModal = () => {
    setOpenModalDelete(false)
    setOpenModalMotivo(false)
  }
  
  return (
    <Controls.ModalComponent
    handleOpen={openModalMotivo}
    handleClose={() => setOpenModalMotivo(false)}
    maxWidth="lg" 
  >
    <Grid container spacing={2} direction="row" justifyContent="center">
      <Grid item xs={6}>
        <h2 style={{ textAlign: "center" }}>INGRESA MOTIVO DE ELIMINACIÓN</h2>
        <Controls.InputSearchComponent label="Ingresa Texto de Búsqueda" name="TEXTO_BUSQUEDA" icon={ICON.SEARCH}/>
      </Grid>

      <br />
      <br />

      <Grid item xs={12}>
        <TableContainer sx={{ height: 200 }}>
          <Table>
            <TableBody>
              { dataDescuento && 
                dataDescuento.map((el, index) => 
                  <TableRow key={index}>
                    <TableCell sx={{ padding: "5px 0" }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={3} sx={{ padding: "5px 15px", border: "solid 1px #ccc", borderRadius: "5px" }}>
                        <span>{el.nombre}</span>
                      </Stack>
                    </TableCell>
                  </TableRow>
              )}

            </TableBody>
          </Table>
        </TableContainer>
      </Grid>

      <br/>

      <Grid item xs={12}>
        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
          <Controls.ButtonComponent title="CANCELAR" className={"button-secondary"} onClick={closeModal} />
          <Controls.ButtonComponent title="CONFIRMAR" className={"button-principal"} />
        </Stack>
      </Grid>
    </Grid>
  </Controls.ModalComponent>
  )
}


const TecladoVirtual = () => {
  const [isBlockMayus, setIsBlockMayus] = useState(false);

  const teclas = [
    { valueMinus: "q", valueMayus: "Q", colSpanStart: 1, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "w", valueMayus: "W", colSpanStart: 2, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "e", valueMayus: "E", colSpanStart: 3, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "r", valueMayus: "R", colSpanStart: 4, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "t", valueMayus: "T", colSpanStart: 5, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "y", valueMayus: "Y", colSpanStart: 6, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "u", valueMayus: "U", colSpanStart: 7, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "i", valueMayus: "I", colSpanStart: 8, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "o", valueMayus: "O", colSpanStart: 9, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { colSpanStart: 10, colSpanEnd: 2, rowSpanStart: 1, rowSpanEnd: 1, icon: ICON.BACKSPACE },
    { valueMinus: "7", valueMayus: "7", colSpanStart: 12, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "8", valueMayus: "8", colSpanStart: 13, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "9", valueMayus: "9", colSpanStart: 14, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    
    { valueMinus: "a", valueMayus: "A", colSpanStart: 1, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "s", valueMayus: "S", colSpanStart: 2, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "d", valueMayus: "D", colSpanStart: 3, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "f", valueMayus: "F", colSpanStart: 4, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "g", valueMayus: "G", colSpanStart: 5, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "h", valueMayus: "H", colSpanStart: 6, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "j", valueMayus: "J", colSpanStart: 7, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "l", valueMayus: "L", colSpanStart: 8, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "ñ", valueMayus: "Ñ", colSpanStart: 9, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "4", valueMayus: "4", colSpanStart: 12, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "5", valueMayus: "5", colSpanStart: 13, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "6", valueMayus: "6", colSpanStart: 14, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    
    { txt: "BLOCK MAYUS", colSpanStart: 1, colSpanEnd: 2, rowSpanStart: 1, rowSpanEnd: 1, action: (value) => setIsBlockMayus(value)},
    { valueMinus: "z", valueMayus: "Z", colSpanStart: 3, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "x", valueMayus: "X", colSpanStart: 4, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "c", valueMayus: "C", colSpanStart: 5, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "v", valueMayus: "V", colSpanStart: 6, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "b", valueMayus: "B", colSpanStart: 7, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "n", valueMayus: "N", colSpanStart: 8, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "m", valueMayus: "M", colSpanStart: 9, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { colSpanStart: 10, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1, icon: ICON.KEY_UP },
    { valueMinus: "1", valueMayus: "1", colSpanStart: 12, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "2", valueMayus: "2", colSpanStart: 13, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "3", valueMayus: "3", colSpanStart: 14, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
  
    { txt: "OCULTAR", colSpanStart: 1, colSpanEnd: 2, rowSpanStart: 1, rowSpanEnd: 1, icon: ICON.KEYBOARD, color: "#00497E" },
    { txt: "ESPACIO", colSpanStart: 3, colSpanEnd: 5, rowSpanStart: 1, rowSpanEnd: 1},
    { valueMinus: ",", valueMayus: ",", colSpanStart: 8, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { colSpanStart: 9, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1, icon: ICON.KEY_LEFT },
    { colSpanStart: 10, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1, icon: ICON.KEY_DOWN },
    { colSpanStart: 11, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1, icon: ICON.KEY_RIGHT },
    { valueMinus: "0", valueMayus: "0", colSpanStart: 12, colSpanEnd: 2, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: ".", valueMayus: ".", colSpanStart: 14, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
  ]
  const [letras, setLetras] = useState(teclas);

  
  return (
    <div className="tecladoVirtual">
      { letras.length > 0 && 
        letras.map((el, index) => 
          <div key={index} onClick={() => el.action && el.action(!isBlockMayus)} style={{ gridColumn: `${el.colSpanStart} / ${el.colSpanEnd} span`, backgroundColor: `${el.color || "#fff"}`, color: `${el.color && "#fff"}` }}>
            { el.icon && el.icon }
            { el.txt }
            { isBlockMayus ? el.valueMinus : el.valueMayus }
          </div>
        )
      }
    </div>
  )
}