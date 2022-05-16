import React, { useEffect, useState } from "react";
import clsx from 'clsx';
import {
  Button,
  Grid,
  Table,
  DialogContent,
  DialogActions,
  TableCell,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  Stack, 
  TablePagination,
} from "@mui/material";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import {
  BootstrapDialog,
  BootstrapDialogTitle,
} from "../../../../framework/components/form/modal/ModalComponent";
import { ICON } from '../../../../framework/components/form/icons/Icons';
import Controls from '../../../../framework/components/Controls';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles({
  input: {
    
  },
  activate: {
    backgroundColor: "#d6d8f9",
  },
  cantidadRecibida: {
    width: "100px"
  }
});

const OperacionLogisticaHistorialDetailPage = ({ handleOpen, handleClose, list, listHistorialOrdenProducts }) => {
  const [data, setData] = useState([]);

  const formatHour = (s) => {
    let hour = Array.from(s).slice(11, 13)
    let hourString = hour.join("")

    if ((parseInt(hourString) >= 0) && (parseInt(hourString) <= 11)) {
      return "AM";
    } else {
      return "PM";
    }
  }
  
  // useEffect(() => {
  //   if (list.length > 0) {
  //     const NewData = list.map(el => ({
  //       ...el,
  //       TIME: formatHour(el?.FECHA_EMITIDO)
  //     }))
  //     setData(NewData)
  //   }
  // }, [ list ])

  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={handleOpen}
        fullWidth={true}
        maxWidth={"lg"}
      >
        <BootstrapDialogTitle
          // id="customized-dialog-title"
          onClose={handleClose}
        >
          HISTORIAL DE PRODUCTO
        </BootstrapDialogTitle>
        <TableOrdenCompra
          list={list}
          listHistorialOrdenProducts={listHistorialOrdenProducts}
        />
        <DialogActions>
          <Stack
            p={1}
            spacing={2}
            width="100%"
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            {/* <Button className={"button-principal"} variant="contained" onClick={handleClose}>Volver</Button> */}
            <Controls.ButtonComponent title="VOLVER" className="button-principal" icon={ICON.BACK} onClick={handleClose} />
          </Stack>
        </DialogActions>
      </BootstrapDialog>
    </>
  );
};

const TableOrdenCompra = ({ list, listHistorialOrdenProducts }) => {
  const classes = useStyles();

  const HeaderTableHistorialCompraProducto = [
    { name: 'FECHA Y HORA'},
    { name: 'N° ORDEN COMPRA'},
    { name: 'CÓDIGO ARTICULO'},
    { name: 'NOMBRE ARTICULO'},
    { name: 'MARCA Y PRESENTACIÓN'},
    { name: 'PROVEEDOR'},
    { name: 'MONEDA'},
    { name: 'CANTIDAD'},
    { name: 'PRECIO'},
    { name: 'VALOR'},
  ]

  const HeaderTableHistorialIngreso = [
    { name: 'FECHA Y HORA'},
    { name: 'DOCUMENTO DE INGRESO'},
    { name: 'PROVEEDOR'},
    { name: 'CANTIDAD RECIBIDA'},
    { name: 'U. INVENTARIO'},
    { name: 'PRECIO UNIT'},
    { name: 'IGV'},
    { name: 'PRECIO TOTAL'},
    { name: 'USUARIO ENCARGADO'},
  ]

  return (
    <Grid container spacing={2}>            
      <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
        <Paper sx={{ p: 2, display: "flex", flexDirection: "column", mt: 3 }}>
          <React.Fragment>
            <Box sx={{ width: '100%' }}>  
              <Controls.Title>Historial de Compras del Producto</Controls.Title>
              <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
                  <TableHead className={"header-table"}>
                    <TableRow>
                      {
                        HeaderTableHistorialCompraProducto?.map( head => ( <TableCell align="center" key={head.name}>{head.name}</TableCell> ))
                      }
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {(listHistorialOrdenProducts?.length > 0) ? listHistorialOrdenProducts.map((row,i) => (
                      <TableRow key={row?.ID_ORDEN_COMPRA} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} >
                        {/* <TableCell align="center">{`${row?.FECHA_EMISION} ${row?.TIME}`}</TableCell>               */}
                        <TableCell align="center">{`${row?.FECHA_REGISTRADA}`}</TableCell>              
                        <TableCell align="center">{row?.NRO_ORDEN_COMPRA}</TableCell>              
                        <TableCell align="center">{row?.CODIGO_PRODUCTO}</TableCell>
                        <TableCell align="center">{row?.NOMBRE_CORTO}</TableCell>
                        <TableCell align="center">{row?.DESCRIPCION_PRESENTACION}</TableCell>
                        <TableCell align="center">{row?.RAZON_SOCIAL}</TableCell>
                        <TableCell align="center">{row?.MONEDA}</TableCell>
                        <TableCell align="center">{row?.CANTIDAD}</TableCell>         
                        <TableCell align="center">{row?.PRECIO_UNITARIO}</TableCell>         
                        <TableCell align="center">{(row?.CANTIDAD * row?.PRECIO_UNITARIO).toFixed(3)}</TableCell>         
                      </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell
                          p={10}
                          colSpan={HeaderTableHistorialCompraProducto.length}
                          align="center"
                        >
                          No hay datos
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </React.Fragment>
        </Paper>
        <br/>
        <Paper sx={{ p: 2, display: "flex", flexDirection: "column", mt: 3 }}>
          <React.Fragment>
            <Box sx={{ width: '100%' }}>  
              <Controls.Title>Historial de Ingresos</Controls.Title>
              <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
                  <TableHead className={"header-table"}>
                    <TableRow>
                      {
                        HeaderTableHistorialIngreso?.map( head => ( <TableCell align="center" key={head.name}>{head.name}</TableCell> ))
                      }
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {(list?.length > 0) ? list.map((row,i) => (
                      <TableRow key={row?.ID_OPERACION_LOGISTICA} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} >
                        {/* <TableCell align="center">{`${row?.FECHA_EMISION} ${row?.TIME}`}</TableCell>               */}
                        <TableCell align="center">{`${row?.FECHA_EMISION}`}</TableCell>              
                        <TableCell align="center">{row?.CORRELATIVO}</TableCell>              
                        <TableCell align="center">{row?.RAZON_SOCIAL}</TableCell>
                        <TableCell align="center">{row?.C_RECIBIDA}</TableCell>
                        <TableCell align="center">{row?.U_INVENTARIO}</TableCell>
                        <TableCell align="center">{row?.PRECIO_UNITARIO}</TableCell>
                        <TableCell align="center">{row?.IGV}</TableCell>
                        <TableCell align="center">{row?.TOTAL}</TableCell>         
                        <TableCell align="center">{row?.USERNAME}</TableCell>         
                      </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell
                          p={10}
                          colSpan={HeaderTableHistorialIngreso.length}
                          align="center"
                        >
                          No hay datos
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </React.Fragment>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default OperacionLogisticaHistorialDetailPage;
