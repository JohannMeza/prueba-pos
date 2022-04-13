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

const OperacionLogisticaHistorialDetailPage = ({ handleOpen, handleClose, list, setList }) => {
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
  
  useEffect(() => {
    if (list.length > 0) {
      const NewData = list.map(el => ({
        ...el,
        TIME: formatHour(el?.FECHA_EMITIDO)
      }))
      setData(NewData)
      console.log(NewData);
    }
  }, [ list ])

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
          list={data}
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

const TableOrdenCompra = ({ list }) => {
  const classes = useStyles();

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
    <Paper sx={{ p: 2, display: "flex", flexDirection: "column", mt: 3 }}>
      <Box>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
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
                      <TableCell align="center">{`${row?.FECHA_EMISION} ${row?.TIME}`}</TableCell>              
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
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
};

export default OperacionLogisticaHistorialDetailPage;
