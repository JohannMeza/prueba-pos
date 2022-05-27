import React from "react";
import { Paper, Box, Grid, Stack } from "@mui/material";
import { ICON } from "../../../framework/components/form/icons/Icons";
import Controls from "../../../framework/components/Controls";
import "./CategorySubcategory.css";

export default function CategorySubcategory() {
  return (
    <Grid item xs={6}>
      <Paper sx={{ display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          <Box>
            <Controls.InputSearchComponent
              label="Ingresa Texto de Búsqueda"
              name="TEXTO_BUSQUEDA"
              icon={ICON.SEARCH}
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
  );
}
