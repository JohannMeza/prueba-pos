import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  Stack,
  TableRow,
  Paper,
  TablePagination,
  Box,
} from "@mui/material";
import Controls from "../../../../framework/components/Controls";
import { ICON } from "../../../../framework/components/form/icons/Icons";
// import ModifcadoresDetailPage from "../detail/ModificadoresDetailPage";

export default function ModificadorTable({
  title,
  data,
  setIsType,
  setOpenModal,
  isSetUpdate,
  searchModificadores,
  pagination,
  setPagination,
  form,
}) {
  const handleChangePage = (event, newPage) => {
    setPagination({ ...pagination, page: newPage });
    searchModificadores(form, newPage, pagination.rowsPerPage);
  };

  const handleChangeRowsPerPage = (event) => {
    searchModificadores(form, 0, parseInt(event.target.value, 10));
    setPagination({ ...pagination, page: 0 });
  };

  const headTable = [
    { name: "CODIGO" },
    { name: "MODIFICADOR" },
    { name: "ESTADO" },
    { name: "" },
  ];

  const updateModificador = (data) => {
    setIsType("update");
    isSetUpdate(data);
    setOpenModal(true);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Controls.Title>{title}</Controls.Title>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} size="small">
          <TableHead className={"header-table"}>
            <TableRow>
              {headTable?.map((head) => (
                <TableCell align="center" key={head.name}>
                  {head.name}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.length > 0 ? (
              data.map((row, i) => (
                <TableRow
                  key={i}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell align="center">{row.CODIGO}</TableCell>
                  <TableCell align="center">{row.NOMBRE_MODIFI}</TableCell>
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
                        onClick={() => updateModificador(row)}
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
        component="div"
        count={pagination.total || 1}
        rowsPerPage={pagination.rowsPerPage}
        page={pagination.page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}
