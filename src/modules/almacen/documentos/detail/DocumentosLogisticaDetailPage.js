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

const DocumentosLogisticaDetailPage = ({
  handleOpen,
  handleClose,
  resultProveedorSelect,
  listMonedas,
  dataCabecera,
  ListIngresoMercaderiaCanje,
  canjeTotal,
  setCanjeTotal,
  productsCanje,
  setProductsCanje,
  setSeleccion
}) => {
  const [list, setList] = useState([]);

  const addCanje = () => {
    const newList = list.filter(document => {
      if (document?.CHECK_ORDEN){    
        return {...document}
      }
    })
    setProductsCanje(newList)
  }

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
          onClose={handleClose}
        >
          BÚSQUEDA DE INGRESO DE MERCADERÍA
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
              <React.Fragment>
                <Box >
                  <Controls.Title>Referencias del Proceso</Controls.Title>
                  <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                      <Controls.InputComponent label="RUC" name="ID_TIPO_DOCUMENTO" value={resultProveedorSelect?.ID_TRIBUTARIO} disabled={true} />
                    </Grid>
                    <Grid item xs={12} sm={6} md={4} lg={1.5} xl={3} xxl={2}>
                      <Controls.InputComponent label="Razón social" name="USUARIO_ESTADO" value={resultProveedorSelect?.label} disabled={true} />
                    </Grid>
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                      <Controls.InputComponent label="Moneda" name="MONEDA" value={listMonedas?.filter(moneda => moneda.value == dataCabecera?.ID_MONEDA ? moneda?.label : '')[0]?.label || ''} disabled={true} />
                    </Grid>
                  </Grid>
                </Box>
              </React.Fragment>
            </Paper>
          </Grid>
        <TableIngresoMercaderiaCanje
          list={ListIngresoMercaderiaCanje}
          setList={setList}
          dataCabecera={dataCabecera}
          canjeTotal={canjeTotal}
          setCanjeTotal={setCanjeTotal}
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
            <Button
              className={"button-secondary"}
              variant="contained"
              onClick={() => {
                handleClose();
              }}
            >
              Volver
            </Button>
            <Button
              className={"button-principal"}
              variant="contained"
              onClick={() => {
                addCanje();
                handleClose();
                setSeleccion(true)
              }}
            >
              SELECCIONAR
            </Button>
          </Stack>
        </DialogActions>
        </DialogContent>  
      </BootstrapDialog>
    </>
  );
};

const TableIngresoMercaderiaCanje = ({ list, setList, dataCabecera, canjeTotal, setCanjeTotal }) => {
  const [checkAll, setCheckAll] = useState(false);
  const [seleccion, setSeleccion] = useState(0);
  const classes = useStyles();

  const canjeTotalSum = () => {
    let x = 0;
    setCanjeTotal(0);
    list.forEach(document => {
      if (document?.CHECK_ORDEN){    
        setCanjeTotal(canjeTotal => (canjeTotal + document.TOTAL))
        x++
      }
    })
    setSeleccion(x)
  }

  const onChangeCheck = (e, index) => {
    const { name, checked } = e?.target;
    let new_list = [...list];
    new_list[index][name] = checked;
    setList(new_list);
    canjeTotalSum()
  };

  const handleChangeCheckAll = (e) => {
    const { checked } = e?.target;
    let new_list = [...list];
    new_list.map(x => {
      x.CHECK_ORDEN = checked;
    })
    setCheckAll(checked);
    setList(new_list);
    canjeTotalSum();
  }

  const HeaderTableProductOrdenCompra = [
    { name: 'N° INGRESO DE INVENTARIO' },
    { name: 'FECHA EMISIÓN' },
    { name: 'ESTADO' },
    { name: 'VALOR' },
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
                    <TableCell align="center"> Todos <Controls.CheckComponent checked={checkAll || false} name="checkAll" onChange={handleChangeCheckAll} /> </TableCell>
                    {
                      HeaderTableProductOrdenCompra?.map(head => (<TableCell align="left" key={head.name}>{head.name}</TableCell>))
                    }
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(list?.length > 0) ? list.map((row, i) => (
                    <TableRow key={row?.ID_OPERACION_LOGISTICA} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                      <TableCell align="left"><Controls.CheckComponent checked={row?.CHECK_ORDEN || false} name="CHECK_ORDEN" onChange={(e) => onChangeCheck(e, i)} /> </TableCell>
                      <TableCell align="left">{row?.CORRELATIVO}</TableCell>
                      <TableCell align="left">{row?.FECHA_EMISION}</TableCell>
                      <TableCell align="left">{row?.D_ESTADO}</TableCell>
                      <TableCell align="left">{row?.TOTAL?.toFixed(3)}</TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell
                        p={10}
                        colSpan={HeaderTableProductOrdenCompra.length}
                        align="center"
                      >
                        No hay datos
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            <Box style={ { display: 'flex', justifyContent: 'flex-end', marginBottom: 10 } }>
              <Grid display="flex" justifyContent="flex-end" sx={{ mt: 4, width: 500 }} container spacing={4}>
              {/* <Grid display="flex"> */}
                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4} >
                  <Controls.InputComponent label="Monto a Canjear" name="CANJEAR" value={canjeTotal.toFixed(3)} disabled={true}/>
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                  <Controls.InputComponent label="Seleccionados" name="SELECCIONADOS" value={seleccion} disabled={true} />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                  <Controls.InputComponent label="Valor" name="VALOR" value={dataCabecera?.MONTO} disabled={true} />
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Paper >
  )
}

export default DocumentosLogisticaDetailPage;
