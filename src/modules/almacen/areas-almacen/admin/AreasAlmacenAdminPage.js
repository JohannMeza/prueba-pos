import React from "react";
import { Button, Paper, Box, Grid, Stack } from "@mui/material";
import Title from "../../../../framework/layout/dashboard-layout/Title";
import InputComponent from "../../../../framework/components/form/input/InputComponent";
import SelectComponent from "../../../../framework/components/form/select/SelectComponent";
import HeaderComponent from "../../../../framework/components/form/header/HeaderComponent";
import { List_Filtros } from "../../../../constants/combosConstants";
import { FilterList, DeleteSweep } from "@mui/icons-material";
import TableAdminAreasAlmacen from "./TableAdminAreasAlmacen";
import { headTable } from "./storage";
import UseAreasAlmacenAdminPage from "./UseAreasAlmacenAdminPage";

export const AreasAlmacenAdminPage = () => {
  const {
    handleChangePage,
    handleChangeRowsPerPage,
    form,
    reset,
    handleInputChange,
    list,
    pagination,
    page,
    rowsPerPage,
    search,
  } = UseAreasAlmacenAdminPage();

  return (
    <Grid container spacing={3}>
      {/* <HeaderComponent title={opcion?.name} url="/almacen/orden-requerimiento/orden-requerimiento" icon={opcion?.ICON}/>       */}
      <Grid item xs={12}>
        <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>
          <React.Fragment>
            <Box>
              <Title>Filtros de Búsqueda</Title>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                  <InputComponent
                    label="Búsqueda por Nombre"
                    name="AREA_ALMACEN"
                    onChange={handleInputChange}
                    value={form.AREA_ALMACEN}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                  <SelectComponent
                    label="Estado"
                    list={List_Filtros.Estados}
                    name="FLG_ESTADO"
                    onChange={handleInputChange}
                    value={form.FLG_ESTADO}
                  />
                </Grid>
              </Grid>
            </Box>
            <br />
            <Stack
              spacing={2}
              justifyContent="center"
              alignItems="center"
              direction={{
                xs: "column",
                sm: "row",
              }}
            >
              <Button
                variant="contained"
                className={"button-secondary"}
                startIcon={<DeleteSweep />}
                onClick={reset}
              >
                {" "}
                Borrar Selección{" "}
              </Button>
              <Button
                variant="contained"
                className={"button-principal"}
                startIcon={<FilterList />}
                onClick={() => search(page, rowsPerPage)}
              >
                {" "}
                Filtrar{" "}
              </Button>
            </Stack>
          </React.Fragment>
        </Paper>
        <br />
        <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>
          <React.Fragment>
            <TableAdminAreasAlmacen
              list={list}
              columns={headTable}
              title="Lista de Área Almacén"
              pagination={pagination}
              handleChangePage={handleChangePage}
              handleChangeRowsPerPage={handleChangeRowsPerPage}
              rowsPerPage={rowsPerPage}
              page={page}
              loadData={() => search(page, rowsPerPage)}
            />
          </React.Fragment>
        </Paper>
      </Grid>
    </Grid>
  );
};
