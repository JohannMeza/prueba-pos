import React, { useEffect } from 'react';
import { Box, Grid, Stack   } from '@mui/material';
import Controls from "../../../../framework/components/Controls";
import { ICON } from "../../../../framework/components/form/icons/Icons";


let initialEstado = [
  {value: '1', label: 'Activo'},
  {value: '0', label: 'Inactivo'},
]

export default function ModificadoresSearch({ form, handleInputChange, reset, pagination, searchModificadores }) {
  useEffect(() => {
    searchModificadores(form, pagination.page, pagination.rowsPerPage);
  }, []); 

  return (
    <React.Fragment>
      <Box>
        <Controls.Title>Filtros de Búsqueda</Controls.Title>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
            <Controls.InputComponent 
              label="Busca por nombre"
              name="NOMBRE_MODIFI"
              value={form.NOMBRE_MODIFI}
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
            <Controls.SelectComponent
              label="Estado"
              list={initialEstado}
              name="ESTADO"
              onChange={handleInputChange}
              value={form.ESTADO}
            />
          </Grid>
        </Grid>
      </Box>
      
      <br />
      
      <Stack
        spacing={2}
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <Controls.ButtonComponent
          title="Borrar Selección"
          className={"button-secondary"}
          icon={ICON.CANCEL}
          onClick={reset}
        />
        <Controls.ButtonComponent
          title="Filtrar"
          className={"button-principal"}
          icon={ICON.FILTER}
          onClick={() => searchModificadores(form, 0, pagination.rowsPerPage)}
        />
      </Stack>
    </React.Fragment>
  )
}