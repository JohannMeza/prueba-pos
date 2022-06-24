import React, { useState } from "react";
import {
  Box,
  ButtonGroup,
  Grid,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from "@mui/material";
import Controls from "../../../../framework/components/Controls";
import { TabContext, TabList, TabPanel } from "@mui/lab";
import { useHistory } from "react-router-dom";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import FooterComponent from "../admin/FooterComponent";

const listInitial = [
  { label: "FILTRAR/ORDENAR", value: "0" },
  { label: "STATUS 1", value: 1 },
  { label: "STATUS 2", value: 2 },
  { label: "STATUS 3", value: 3 },
  { label: "STATUS 4", value: 4 },
  { label: "STATUS 5", value: 5 },
  { label: "MÁS ANTIGUOS", value: 6 },
  { label: "MÁS RECIENTES", value: 7 },
  { label: "POR COLABORADOR", value: 8 },
];

const dataPedidos = [
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
  {
    id: "001",
    numero_cuenta: "Nº 00000000000",
    name: "Camarero’s name",
    time: "05 min",
    cant_productos: "14 productos",
    cant: "04",
    precio: "S/. 140.00",
  },
];

export default function TomaPedidoPage() {
  const [list, setList] = useState(listInitial);
  const [openModalCamareros, setOpenModalCamareros] = useState(null);
  const [ambiente, setAmbiente] = useState(1);

  return (
    <IndexLayout footerBar={<FooterComponent />}>
      <Grid container spacing={2} >
        <Grid item xs={12}>
          <Box>
            <Grid container spacing={2}>
              <Grid item xs={4}>
                <ButtonGroup
                  variant="contained"
                  aria-label="outlined primary button group"
                  sx={{
                    width: "100%",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "row",
                  }}
                >
                  <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                    <Controls.ButtonComponent
                      title="FILTROS"
                      className={
                        ambiente === 1 ? "button-secondary" : "button-light-blue"
                      }
                      size={"medium"}
                      sx={{ width: "100%" }}
                      onClick={() => setAmbiente(1)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                    <Controls.ButtonComponent
                      title="ÁREA"
                      className={
                        ambiente === 2 ? "button-secondary" : "button-light-blue"
                      }
                      size={"medium"}
                      sx={{ width: "100%" }}
                      onClick={() => setAmbiente(2)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                    <Controls.ButtonComponent
                      title="ESTADO"
                      className={
                        ambiente === 3 ? "button-secondary" : "button-light-blue"
                      }
                      size={"medium"}
                      sx={{ width: "100%" }}
                      onClick={() => setAmbiente(3)}
                    />
                  </Grid>
                </ButtonGroup>
              </Grid>

              <Grid item xs={4}>
                <Controls.SelectComponent list={list} value="0" />
              </Grid>

              <Grid item xs={4}>
                <Controls.InputSearchComponent
                  label="Ingresa Texto de Búsqueda"
                  icon={ICON.SEARCH}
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
            <Box>000 pedidos ingresos</Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="css-bg-celeste">
                00
              </Box>
              <Box>Status 01</Box>
            </Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="css-bg-celeste">
                00
              </Box>
              <Box>Status 02</Box>
            </Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="css-bg-celeste">
                00
              </Box>
              <Box>Status 03</Box>
            </Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="css-bg-celeste">
                00
              </Box>
              <Box>Status 04</Box>
            </Box>
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <Grid
            container
            justifyContent="center"
            sx={{
              padding: "5px",
              gap: "25px",
              height: "520px",
              overflow: "auto",
            }}
            className="scrollbar-box"
          >
            {dataPedidos &&
              dataPedidos.map((el, index) => (
                <Grid
                  item
                  xs={12}
                  key={index}
                  sx={{
                    borderRadius: "15px",
                    boxShadow: "0 4px 4px 0 rgba(0,0,0,.25)",
                    border: "1px solid #ccc",
                  }}
                >
                  <Grid
                    container
                    sx={{ padding: "5px" }}
                    className="color-principal"
                  >
                    <Grid item xs={6}>
                      <Grid container>
                        <Grid
                          item
                          xs={2}
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            borderRight: "1px solid #ccc",
                          }}
                        >
                          {el.id}
                        </Grid>
                        <Grid item xs={8} sx={{ padding: "10px" }}>
                          <Box className="color-principal">
                            {el.numero_cuenta}
                          </Box>
                          <Box
                            className="color-principal"
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: "5px",
                            }}
                          >
                            {ICON.PERSON}
                            {el.name}
                          </Box>
                        </Grid>
                        <Grid item xs={2} sx={{ padding: "10px" }}>
                          <Controls.ButtonIconComponent
                            icon={ICON.EDIT}
                            title="Editar"
                            onClick={() => setOpenModalCamareros(true)}
                          />
                        </Grid>
                      </Grid>
                    </Grid>

                    <Grid item xs={6}>
                      <Grid container>
                        <Grid item xs={5} sx={{ padding: "10px" }}>
                          <Box
                            className="color-principal"
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: "5px",
                            }}
                          >
                            {ICON.TIMER_OUTLINE}
                            {el.time}
                          </Box>
                          <Box
                            className="color-principal"
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: "5px",
                            }}
                          >
                            {ICON.PERSON}
                            {el.cant_productos}
                          </Box>
                        </Grid>
                        <Grid
                          item
                          xs={3}
                          sx={{
                            display: "flex",
                            padding: "10px",
                            alignItems: "center",
                          }}
                        >
                          <Box
                            className="color-principal"
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: "5px",
                            }}
                          >
                            {ICON.PERSON}
                            {el.cant}
                          </Box>
                        </Grid>
                        <Grid
                          item
                          xs={4}
                          sx={{
                            display: "flex",
                            padding: "10px",
                            alignItems: "center",
                          }}
                        >
                          <Box className="color-principal">{el.precio}</Box>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              ))}
          </Grid>
        </Grid>
      </Grid>

      {openModalCamareros && (
        <ModalResponsableMesa
          openModal={openModalCamareros}
          setOpenModal={setOpenModalCamareros}
        />
      )}
    </IndexLayout>
  );
}

const dataCamareros = [
  { nombre: "JUAN BRICEÑO CUEVA", rol: "Camarero", id: 1 },
  { nombre: "JUAN BRICEÑO CUEVA", rol: "Camarero", id: 2 },
  { nombre: "JUAN BRICEÑO CUEVA", rol: "Camarero", id: 3 },
  { nombre: "JUAN BRICEÑO CUEVA", rol: "Camarero", id: 4 },
  { nombre: "JUAN BRICEÑO CUEVA", rol: "Camarero", id: 5 },
  { nombre: "JUAN BRICEÑO CUEVA", rol: "Camarero", id: 6 },
  { nombre: "JUAN BRICEÑO CUEVA", rol: "Camarero", id: 7 },
  { nombre: "JUAN BRICEÑO CUEVA", rol: "Camarero", id: 8 },
  { nombre: "JUAN BRICEÑO CUEVA", rol: "Camarero", id: 9 },
  { nombre: "JUAN BRICEÑO CUEVA", rol: "Camarero", id: 10 },
  { nombre: "JUAN BRICEÑO CUEVA", rol: "Camarero", id: 11 },
  { nombre: "JUAN BRICEÑO CUEVA", rol: "Camarero", id: 12 },
  { nombre: "JUAN BRICEÑO CUEVA", rol: "Camarero", id: 13 },
  { nombre: "JUAN BRICEÑO CUEVA", rol: "Camarero", id: 14 },
];

const ModalResponsableMesa = ({ openModal, setOpenModal }) => {
  const [camereroActivo, setCamareroActivo] = useState(null);

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row">
        <Grid item xs={6}>
          <Typography variant="subtitle1" component="div">
            SELECCIONA RESPONSABLE DE MESA 0000
          </Typography>
        </Grid>

        <br />

        <Grid item xs={12}>
          <Grid container spacing={2}>
            {dataCamareros &&
              dataCamareros.map((el, index) => (
                <Grid item xs={3} sx={{ padding: "5px" }} key={index}>
                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    className={
                      el.id === camereroActivo
                        ? "button-principal"
                        : "button-secondary"
                    }
                    onClick={() => setCamareroActivo(el.id)}
                    sx={{
                      padding: "5px",
                      borderRadius: "10px",
                      border: "2px solid #070942",
                    }}
                  >
                    <span>{ICON.PERSON}</span>
                    <Box sx={{ textAlign: "center" }}>
                      <Typography variant="subtitle1" component="b">
                        {el.nombre}
                      </Typography>
                      <Typography variant="subtitle1" component="div">
                        {el.rol}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
              ))}
          </Grid>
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
    </Controls.ModalComponent>
  );
};
