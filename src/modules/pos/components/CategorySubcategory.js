import React, { useState } from "react";
import { Paper, Box, Grid, Stack } from "@mui/material";
import { ICON } from "../../../framework/components/form/icons/Icons";
import Controls from "../../../framework/components/Controls";
import "./CategorySubcategory.css";
import TecladoAlfanumerico from "./TecladoAlfanumerico";

export default function CategorySubcategory() {
  const [form, setForm] = useState({ SEARCH_CATEGORY: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  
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
              onClick={() => setNameInputFocus("SEARCH_CATEGORY")}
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
              <Box className="styleBox styleBoxGrupo">GRUPO</Box>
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
              <Box className="styleBox styleBoxSubGrupo">SUBGRUPO</Box>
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
              <Box className="styleBox styleBoxProducto">PRODUCTO</Box>
            </Stack>
          </Box>
        </React.Fragment>

        {nameInputFocus && (
          <TecladoAlfanumerico
            float={true}
            nameInputFocus={nameInputFocus}
            setNameInputFocus={setNameInputFocus}
            form={form}
            setForm={setForm}
          />
        )}
      </Paper>
    </Grid>
  );
}
