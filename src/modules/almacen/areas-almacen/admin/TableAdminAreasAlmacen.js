import React, { useState } from "react";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  Stack,
  TableRow,
  TablePagination,
} from "@mui/material";
import Paper from "@mui/material/Paper";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import Box from "@mui/material/Box";
import Title from "../../../../framework/layout/dashboard-layout/Title";
import AddIcon from "@mui/icons-material/Add";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import AreaAlmacenModal from "./AreaAlmacenModal";
import { initialDataModal } from "./storage";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../../EnvConstants";
import { UserUtil } from "../../../../util/UserUtil";

const TableAdminAreasAlmacen = ({
  title,
  columns,
  list,
  pagination,
  page,
  rowsPerPage,
  handleChangePage,
  handleChangeRowsPerPage,
  loadData,
}) => {
  // Avoid a layout jump when reaching the last page with empty rows.
  // const emptyRows = page > 0 ? Math.max(0, (1 + page) * rowsPerPage - data.length) : 0;
  const [openModal, setOpenModal] = useState(false);
  const [dataModal, setDataModal] = useState(initialDataModal);

  const handleCloseModal = () => {
    setDataModal(initialDataModal);
    setOpenModal(false);
  };

  const handleSave = (data) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 100,
      params: { ...data, ID_USER: UserUtil.getUserId() },
      fnOk: (resp) => {
        let message = resp?.message;
        loadData();
        handleCloseModal();
      },
    });
  };

  return (
    <>
      <Box sx={{ width: "100%" }}>
        <Title>{title}</Title>
        <br />
        <Stack
          spacing={2}
          direction="row"
          justifyContent="right"
          alignItems="right"
        >
          <Button
            className={"button-secondary"}
            variant="contained"
            startIcon={<FileDownloadIcon />}
            size="small"
          >
            {" "}
            DESCARGAR{" "}
          </Button>
          <Button
            className="button-blue"
            variant="contained"
            startIcon={<AddIcon />}
            size="small"
            onClick={() => {
              setOpenModal(true);
            }}
          >
            {" "}
            NUEVO{" "}
          </Button>
        </Stack>
        <br />
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
            <TableHead className={"header-table"}>
              <TableRow>
                {columns?.map((head) => (
                  <TableCell align="center" key={head.name}>
                    {head.name}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {list?.length > 0 ? (
                list.map((row, i) => (
                  <TableRow
                    key={row.ID_AREA_ALMACEN}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell align="center">{row.CORRELATIVO}</TableCell>
                    <TableCell align="center">{row.NOMBRE}</TableCell>
                    <TableCell align="center">{row.DESCRIPCION}</TableCell>
                    <TableCell align="center">{row.OBSERVACION}</TableCell>
                    <TableCell align="center">
                      {Boolean(row.AJUSTE_DIARIO) ? "Activo" : "Inactivo"}
                    </TableCell>
                    {/* <TableCell align="center" key={row.FECHA_MODIFICACION}>{row.FECHA_MODIFICACION}</TableCell>          */}
                    <TableCell align="center">
                      {Boolean(row.ESTADO) ? "Activo" : "Inactivo"}
                    </TableCell>
                    <TableCell align="center" key={i}>
                      <IconButton
                        aria-label="edit"
                        color="primary"
                        onClick={() => {
                          setDataModal({
                            ...row,
                            ESTADO: Boolean(row.ESTADO),
                            AJUSTE_DIARIO: Boolean(row.AJUSTE_DIARIO),
                          });
                          setOpenModal(true);
                        }}
                      >
                        <EditIcon fontSize="inherit" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell p={10} colSpan={columns.length} align="center">
                    No hay datos
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        {(pagination?.Total || 0) > 0 && (
          <TablePagination
            component="div"
            count={pagination.Total || 0}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        )}
      </Box>
      {openModal && (
        <AreaAlmacenModal
          handleOpen={openModal}
          handleClose={handleCloseModal}
          dataModal={dataModal}
          save={handleSave}
        />
      )}
    </>
  );
};

export default TableAdminAreasAlmacen;
