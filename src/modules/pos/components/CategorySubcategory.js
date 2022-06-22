import React, { useRef, useState } from "react";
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
import { ICON } from "../../../framework/components/form/icons/Icons";
import Controls from "../../../framework/components/Controls";
import "./CategorySubcategory.css";
import TecladoAlfanumerico from "./TecladoAlfanumerico";
import { useFormTeclado } from "../../../hooks/useFormTeclado";

export default function CategorySubcategory() {
  const [form, setForm] = useState({ SEARCH_CATEGORY: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  const [openModal, setOpenModal] = useState(null)
  const [openModalBusquedaProduct, setOpenModalBusquedaProduct] = useState(null);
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
              onClick={() => setOpenModal(true)}
            />
          </Box>
          <Box>
            <Stack direction="row" sx={{ flexWrap: "wrap" }}>
              <Box className="styleBox styleBoxGrupo">GRUPO</Box>
              <Box className="styleBox styleBoxGrupo">GRUPO</Box>
              <Box className="styleBox styleBoxGrupo">GRUPO</Box>
              <Box className="styleBox styleBoxGrupo">GRUPO</Box>
              <Box className="styleBox styleBoxGrupo">GRUPO</Box>
              <Box className="styleBox styleBoxGrupo">GRUPO</Box>
              <Box className="styleBox styleBoxGrupo">GRUPO</Box>
              <Box className="styleBox styleBoxGrupo">GRUPO</Box>
              <Box className="styleBox styleBoxGrupo">GRUPO</Box>
              <Box className="styleBox styleBoxGrupo" onClick={() => setOpenModalBusquedaProduct(true)}>VER MÁS</Box>
            </Stack>
          </Box>
          <hr />
          <Box>
            <Stack direction="row" sx={{ flexWrap: "wrap" }}>
              <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
              <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
              <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
              <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
              <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
              <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
              <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
              <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
              <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
              <Box className="styleBox styleBoxSubGrupo" onClick={() => setOpenModalBusquedaProduct(true)}>VER MÁS</Box>
            </Stack>
          </Box>
          <hr />
          <Box>
            <Stack direction="row" sx={{ flexWrap: "wrap" }}>
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
              <Box className="styleBox styleBoxProducto" onClick={() => setOpenModalBusquedaProduct(true)}>VER MÁS</Box>
            </Stack>
          </Box>
        </React.Fragment>

        {openModal && <ModalSearchProduct openModal={openModal} setOpenModal={setOpenModal} />}
        {openModalBusquedaProduct && <ModalBusqueda openModal={openModalBusquedaProduct} setOpenModal={setOpenModalBusquedaProduct} />}
      </Paper>
    </Grid>
  );
}


const dataProduct = [
  {NOMBRE: "NOMBRE DEL PRODUCTO NOMBRE DEL PRODUCTO NOMBRE ", COD: "123456789"},
  {NOMBRE: "NOMBRE DEL PRODUCTO NOMBRE DEL PRODUCTO NOMBRE ", COD: "123456789"},
  {NOMBRE: "NOMBRE DEL PRODUCTO NOMBRE DEL PRODUCTO NOMBRE ", COD: "123456789"},
  {NOMBRE: "NOMBRE DEL PRODUCTO NOMBRE DEL PRODUCTO NOMBRE ", COD: "123456789"},
  {NOMBRE: "NOMBRE DEL PRODUCTO NOMBRE DEL PRODUCTO NOMBRE ", COD: "123456789"},
]

const ModalSearchProduct = ({ openModal, setOpenModal }) => {
  const [form, setForm] = useState({ SEARCH_PRODUCT: "" }); // STATE DE INPUTS AL ESCRIBIR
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
          <h2 style={{ textAlign: "center" }}>INGRESA PRODUCTO A BUSCAR</h2>
          <Controls.InputSearchComponent
            label="Ingresa el texto aquí"
            name="SEARCH_PRODUCT"
            value={form.SEARCH_PRODUCT}
            icon={ICON.SEARCH}
            onClick={() => handleInputTeclado("SEARCH_PRODUCT")}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer ref={tableRef} sx={{ height: 190 }} className="scrollbar-box">
            <Table>
              <TableBody>
                {dataProduct && dataProduct.map((el, index) => 
                  <TableRow key={index}>
                    <TableCell sx={{ padding: "10px", position: "relative" }}>
                      <Stack 
                        direction="row" 
                        justifyContent="space-between" 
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
                        <span>{el.NOMBRE}</span>
                        <span>{el.COD}</span>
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
  // const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  // const tableOverflow = useRef(null); // SCROLL CON LAS FECHAS DE ARRIBA Y ABAJO - se necesita para calcular el alto de la caja del scroll
  // const [nameElementsScroll] = useState("[data-products]"); // elementos en el que se desplazara
  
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