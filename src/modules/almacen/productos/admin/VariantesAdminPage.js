import React, { useEffect, useState, useContext, useCallback } from "react";
import {
  Box,
  Grid,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import Controls from "../../../../framework/components/Controls";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import { Context } from "../../../../framework/layout/ContainerLayout";
import { useHistory } from "react-router";
import { EnvConstants } from "../../../../EnvConstants";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { useForm } from "../../../../hooks/useForm";
import { MessageUtil } from "../../../../util/MessageUtil";

let initialValuesEstado = [
  { value: "1", label: "Activo" },
  { value: "0", label: "Inactivo" },
];

let initialValuesPagination = {
  rowsPerPage: 5,
  page: 0,
  total: 0,
};

let valuesInitial = {
  NOMBRE_MODIFI: "",
  ESTADO: "1",
  ID_MODIFICADOR: "",
};

export default function VariantesAdminPage() {
  const { setLoader } = useContext(Context);
  const [
    formSearchVariantes,
    handleFormSearchVariantes,
    formSearchVariantesReset,
  ] = useForm(valuesInitial);
  const [dataVariantes, setDataVariantes] = useState([]);
  const [selectDataVariantes, setSelectDataVariantes] = useState([]);
  const [pagination, setPagination] = useState(initialValuesPagination);
  const [idModificador, setIdModificador] = useState(null);
  const [listVariantes, setListVariantes] = useState([]);
  const [numMaxVariantes, setNumMaxVariantes] = useState(0)
  const [numVariantes, setNumVariantes] = useState(0)
  const { push } = useHistory();

  
  const redirectOtherPage = (url) => {
    push(url);
  };

  const cargarModificadores = (page, rowsPerPage) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 248,
      IsPaginated: true,
      StartRow: rowsPerPage,
      EndRow: page,
      params: { ...formSearchVariantes },
      fnOk: (resp) => {
        setDataVariantes(resp.dataList || []);
        setPagination({ total: resp.total, page, rowsPerPage });
        setListVariantes([])
        setLoader(false);
      },
    });
  };

  const cargarVariantes = (id, numMaxVar) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 275,
      params: { ID_MODIFICADOR: id },
      fnOk: (resp) => {
        setIdModificador(id)
        setListVariantes(resp.dataList || []);
        setNumMaxVariantes(numMaxVar)
        setNumVariantes(resp.dataList ? resp.dataList.length : 0)
        setLoader(false);
      },
    });
  };

  const cargarModificadoresInputSelect = useCallback(() => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 249,
      params: {},
      fnOk: (resp) => {
        setSelectDataVariantes(resp.dataList || []);
        setLoader(false);
      },
    });
  }, [setLoader]);

  const filterModificadores = () => {
    cargarModificadores(0, initialValuesPagination.rowsPerPage);
  };

  const redireccionarPag = () => {
    if (numMaxVariantes <= numVariantes) 
      return MessageUtil("warning", "Advertencia!", "Has alcanzado el número máximo de variantes que puedas agregar");
    
    redirectOtherPage(`/almacen/productos/variantes/new/${idModificador}`)
    
  }

  useEffect(() => {
    cargarModificadores(pagination.page, pagination.rowsPerPage);
    cargarModificadoresInputSelect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>
          <React.Fragment>
            <Box>
              <Controls.Title>Filtros de Búsqueda</Controls.Title>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                  <Controls.SearchComponent
                    list={selectDataVariantes}
                    label="Modificador"
                    name="ID_MODIFICADOR"
                    value={formSearchVariantes.ID_MODIFICADOR}
                    onChange={handleFormSearchVariantes}
                  />
                </Grid>

                <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                  <Controls.SelectComponent
                    label="Estado"
                    list={initialValuesEstado}
                    name="ESTADO"
                    value={formSearchVariantes.ESTADO}
                    onChange={handleFormSearchVariantes}
                  />
                </Grid>

                <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                  <Controls.InputComponent
                    label="Búsqueda por nombre"
                    name="NOMBRE_MODIFI"
                    value={formSearchVariantes.NOMBRE_MODIFI}
                    icon={ICON.SEARCH}
                    onChange={handleFormSearchVariantes}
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
                onClick={formSearchVariantesReset}
              />

              <Controls.ButtonComponent
                title="Filtrar"
                className={"button-principal"}
                icon={ICON.FILTER}
                onClick={filterModificadores}
              />
            </Stack>
          </React.Fragment>
        </Paper>

        <br />

        <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>
          <React.Fragment>
            <Stack
              spacing={2}
              direction="row"
              justifyContent="right"
              alignItems="right"
            >
              <Controls.ButtonComponent
                title="DESCARGAR"
                className={"button-secondary"}
                icon={ICON.FILE_DOWNLOAD}
              />
            </Stack>

            <Box>
              <Controls.Title>
                Listado de Modificadores y sus Variantes
              </Controls.Title>
              <Grid container spacing={2}>
                <Grid item xm={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                  <VariantesTable
                    dataVariantes={dataVariantes}
                    pagination={pagination}
                    setPagination={setPagination}
                    cargarModificadores={cargarModificadores}
                    cargarVariantes={cargarVariantes}
                    idModificador={idModificador}
                  />
                </Grid>

                {idModificador && 
                  <Grid item xm={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                    <TableContainer component={Paper}>
                      <Table sx={{ minWidth: 400 }} size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>CÓDIGO</TableCell>
                            <TableCell>VARIANTE</TableCell>
                            <TableCell>ESTADOS</TableCell>
                            <TableCell>
                              <Controls.ButtonComponent
                                title="Nuevo"
                                className="button-blue"
                                icon={ICON.ADD}
                                onClick={redireccionarPag}
                              />
                            </TableCell>
                          </TableRow>
                        </TableHead>

                        <TableBody>
                          {listVariantes?.length > 0 ? (
                            listVariantes.map((row, i) => (
                              <TableRow
                                key={i}
                                sx={{
                                  "&:last-child td, &:last-child th": {
                                    border: 0,
                                  },
                                }}
                              >
                                <TableCell align="center">
                                  {row.CODIGO}
                                </TableCell>
                                <TableCell align="center">
                                  {row.NOMBRE}
                                </TableCell>
                                <TableCell align="center">
                                  {row.ESTADO ? "Activo" : "Inactivo"}
                                </TableCell>
                                <TableCell align="center">
                                  <Stack
                                    direction="row"
                                    spacing={1}
                                    alignItems="center"
                                    justifyContent="center"
                                  >
                                    <Controls.ButtonIconComponent
                                      title="Editar"
                                      icon={ICON.EDIT}
                                      onClick={() => redirectOtherPage(
                                        `/almacen/productos/variantes/update/${row.ID_VARIANTE}`
                                      )}
                                    />
                                  </Stack>
                                </TableCell>
                              </TableRow>
                            ))
                          ) : (
                            <TableRow>
                              <TableCell p={10} colSpan="5" align="center">
                                Aquí se añadirán las variantes
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Grid>
                }
              </Grid>
            </Box>
          </React.Fragment>
        </Paper>
      </Grid>
    </Grid>
  );
}

const VariantesTable = ({
  dataVariantes,
  pagination,
  setPagination,
  cargarModificadores,
  cargarVariantes,
  idModificador
}) => {
  const { rowsPerPage, page, total } = pagination;

  const handleChangePage = (event, newPage) => {
    setPagination({ ...pagination, page: newPage });
    cargarModificadores(newPage, rowsPerPage);
  };

  const handleChangeRowsPerPage = (event) => {
    cargarModificadores(0, parseInt(event.target.value, 10));
    setPagination({ ...pagination, page: 0 });
  };

  return (
    <>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 400 }} size="small">
          <TableHead>
            <TableRow>
              <TableCell align="center">CÓDIGO</TableCell>
              <TableCell>MODIFICADOR</TableCell>
              <TableCell>N° VARIANTES</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {dataVariantes?.length > 0 ? (
              dataVariantes &&
              dataVariantes.map((el) => (
                <TableRow key={el.ID_MODIFICADOR} style={{ background: el.ID_MODIFICADOR === idModificador ? "#aaaaaa30" : false }}>
                  <TableCell align="center">{el.CODIGO}</TableCell>
                  <TableCell>{el.NOMBRE_MODIFI}</TableCell>
                  <TableCell>
                    <Stack
                      direction="row"
                      spacing={3}
                      alignItems="center"
                      justifyContent="left"
                    >
                      <span>{el.NUMERO_VARIANTES}</span>
                      <Controls.ButtonIconComponent
                        title="Editar"
                        icon={ICON.ARROW_RIGHT}
                        onClick={() => cargarVariantes(el.ID_MODIFICADOR, el.NUMERO_VARIANTES)}
                      />
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell p={10} colSpan="5" align="center">
                  Sin resultados
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={total || 1}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </>
  );
};
