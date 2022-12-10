import React, { useState } from 'react';
import { Box, Grid, Stack, Tab, Table, TableBody, TableCell, TableContainer, TableRow } from "@mui/material";
import Controls from "../../../../framework/components/Controls";
import { TabContext, TabList, TabPanel } from '@mui/lab';
import { ICON } from '../../../../framework/components/form/icons/Icons';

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
]

const dataPedidos = [
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
]

export default function TomaPedido () {
  const [list, setList] = useState(listInitial)
  
  return(
    <TabContext value="1">
      <Grid container spacing={2}>
        <Grid item xs={4}>
          <TabList sx={{ border: "1px solid #ccc", display: "flex" }}>
            <Tab sx={{ flexGrow: 1 }} className="css-bg-celeste" label="PEDIDOS" value="1"></Tab>
            <Tab sx={{ flexGrow: 1 }} className="css-bg-celeste" label="SALÓN" value="2"></Tab>
            <Tab sx={{ flexGrow: 1 }} className="css-bg-celeste" label="DIFERIDOS" value="3"></Tab>  
          </TabList>
        </Grid>

        <Grid item xs={4}>
          <Controls.SelectComponent 
            list={list}
            value="0"
          />
        </Grid>

        <Grid item xs={4}>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            icon={ICON.SEARCH}
          />
        </Grid>
      </Grid>

      <TabPanel value="1">
        <Stack direction="row" spacing={2} alignItems="center" className="color-principal">
          <Box>000 pedidos ingresos</Box>
          <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
            <Box sx={{ p: 1 }} className="css-bg-celeste">00</Box>
            <Box>Status 01</Box>
          </Box>
          <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
            <Box sx={{ p: 1 }} className="css-bg-celeste">00</Box>
            <Box>Status 02</Box>
          </Box>
          <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
            <Box sx={{ p: 1 }} className="css-bg-celeste">00</Box>
            <Box>Status 03</Box>
          </Box>
          <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
            <Box sx={{ p: 1 }} className="css-bg-celeste">00</Box>
            <Box>Status 04</Box>
          </Box>
        </Stack>
        <br />
        <Grid container justifyContent="center" sx={{ padding: "5px", gap: "25px", height: "520px", overflow: "auto" }} className="scrollbar-box">
          { dataPedidos && 
            dataPedidos.map((el, index) => 
              <Grid item xs={10} key={index} sx={{ borderRadius: "25px", boxShadow: "0 4px 4px 0 rgba(0,0,0,.25)", border: "1px solid #ccc" }}>
                <Grid container sx={{ padding: "5px" }} className="color-principal">
                  <Grid item xs={1} sx={{ display: "flex", padding: "10px", alignItems: "center", borderRight: "1px solid #ccc" }}>{el.id}</Grid>
                  <Grid item xs={3} sx={{ padding: "10px" }}>
                    <Box className="color-principal">{el.numero_cuenta}</Box>
                    <Box className="color-principal" sx={{ display: "flex", alignItems: "center", gap: "5px" }}>{ICON.PERSON}{el.name}</Box>
                  </Grid>
                  <Grid item xs={3} sx={{ padding: "10px" }}>
                    <Box className="color-principal" sx={{ display: "flex", alignItems: "center", gap: "5px" }}>{ICON.TIMER_OUTLINE}{el.time}</Box>
                    <Box className="color-principal" sx={{ display: "flex", alignItems: "center", gap: "5px" }}>{ICON.PERSON}{el.cant_productos}</Box>
                  </Grid>
                  <Grid item xs={3} sx={{ display: "flex", padding: "10px", alignItems: "center" }}>
                    <Box className="color-principal" sx={{ display: "flex", alignItems: "center", gap: "5px" }}>{ICON.PERSON}{el.cant}</Box>
                  </Grid>
                  <Grid item xs={2} sx={{ display: "flex", padding: "10px", alignItems: "center" }}>
                    <Box className="color-principal">{el.precio}</Box>
                  </Grid>
                </Grid>
              </Grid>
            )
          }
        </Grid>
      </TabPanel>
    </TabContext>
  )
}