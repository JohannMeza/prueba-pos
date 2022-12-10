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
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { DateUtil } from '../../../../util/DateUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import UseOperacionLogisticaAdminPage from "../admin/UseOperacionLogisticaAdminPage";
import { MessageUtil } from '../../../../util/MessageUtil';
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

const OperacionLogisticaOCompraDetailPage = ({ 
  handleOpen, 
  handleClose, 
  productoSelect,
  resultProveedorSelect,
  proveedorSelect,
  listOrdenCompra,
  listOrdenCompraDetalle,
  listMonedas,
  searchOrdenCompra,
  dataCabecera,
  formulario,
  setFormulario,
  paginationOrdenCompra,
  productsTable,
  setProductsTable,
  setSumaOrdenCompra,
  setSumaPercepcionOrdenCompra,
}) => {
  const [ form, setForm ] = useState({DESDE: DateUtil.getFirstDate ,HASTA: DateUtil.getDateFormat(0), NRO_ORDEN: ''});
  const [ viewTableOrdenCompra, setViewTableOrdenCompra ] = useState(handleOpen)
  const [ viewProductOrdenCompra, setViewProductOrdenCompra ] = useState(false)
  const [ idOrdenCompra, setIdOrdenCompra ] = useState(0);
  const [ list, setList ] = useState([]);

  const totalRow = () => {

    // const newListOrdenCompra = listOrdenCompra?.map(ordenCompra => {
    //   return {
    //     ID_ORDEN_COMPRA: ordenCompra?.ID_ORDEN_COMPRA,
    //     NRO_ORDEN_COMPRA: ordenCompra?.NRO_ORDEN_COMPRA,
    //     FECHA_REGISTRO: ordenCompra?.FECHA_REGISTRO,
    //     ESTADO: ordenCompra?.ESTADO,
    //     DETALLE: listOrdenCompraDetalle?.filter(detalle => ordenCompra.ID_ORDEN_COMPRA === detalle?.ID_ORDEN_COMPRA)
    //   }
    // })

    let sumaRow = 0;
    listOrdenCompra?.map(ordenCompra => {
      sumaRow = 0
      listOrdenCompraDetalle?.map(ordenCompraDetalle => {
        if ((ordenCompra?.ID_ORDEN_COMPRA == ordenCompraDetalle?.ID_ORDEN_COMPRA) && ordenCompraDetalle?.CANTIDAD_PENDIENTE != 0) {
          sumaRow += ordenCompraDetalle?.CANTIDAD * ordenCompraDetalle?.PRECIO_UNITARIO;
        }
      })
      ordenCompra.VALOR = sumaRow.toFixed(3);
    })
  }

  const handleInputChange = ({ target }) => {
    console.log(target.name + " " + target.value);
    setForm({...form, [target.name]: (target.type == 'checkbox' || target.type == 'radio') ? target.checked : target.value});
    setFormulario({...form, [target.name]: (target.type == 'checkbox' || target.type == 'radio') ? target.checked : target.value});
  }

  const save = (data) => {
    setSumaOrdenCompra(0)
    let subTotal = 0;
    let percepcion = 0;
    let vacios = 0;
    const newData = data.filter(item => item.CHECK_ORDEN ? item : null);

    if(newData.length <= 0){
      return MessageUtil("warning","Alerta", "Debe Seleccionar una Orden!");
    }

    newData.find(item => {
      if (item.C_RECIBIDA == undefined || item.C_RECIBIDA === 0){
        vacios +=1
        return MessageUtil("warning","Alerta", `Debe Seleccionar una Cantidad Recibida del Producto ${item.NOMBRE_PRODUCTO}`);
      } else {
        console.log(item);
        subTotal += item.C_RECIBIDA * item.PRECIO_UNITARIO;
        percepcion += item.M_IMPUESTO2;
      }
    })

    setSumaOrdenCompra(subTotal);
    setSumaPercepcionOrdenCompra(percepcion)
    
    if (vacios === 0) {
      console.log({
        ORDEN_COMPRA: newData,
      })

      const newProduct = newData.map(item => ({
        ...item,
        ID_ORDEN_COMPRA_PRODUCTO: item.ID_ORDEN_COMPRA_DETALLE,
        IGV: (item.C_RECIBIDA * item.PRECIO_UNITARIO) * 0.18,
        TOTAL: item.C_RECIBIDA * item.PRECIO_UNITARIO,
        ID_AREA: dataCabecera?.ID_AREA,
      }))

      setProductsTable([...productsTable, ...newProduct]);

      // LoadUtil.loadByQueryId({
      //   url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      //   queryId: 181,
      //   params: {
      //     ORDEN_COMPRA: JSON.stringify(newData),
      //   },
      //   fnOk: (resp) => {
      //     return MessageUtil("success","En Hora buena!", 'La Cantidad Pendiente a sido Actualizada');
      //   }
      // }); 
      handleClose()
    }
    
  }

  useEffect(() => {
    if (listOrdenCompra.length > 0 && listOrdenCompraDetalle.length > 0) {
      totalRow();
    }
  }, [ listOrdenCompra, listOrdenCompraDetalle ])
  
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
          BÚSQUEDA DE ÓRDENES DE COMPRA
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column'}} >
              <React.Fragment>
                <Box >
                  <Controls.Title>Referencias del Proceso</Controls.Title>
                  <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                      <Controls.InputComponent label="RUC" name="ID_TIPO_DOCUMENTO" value={resultProveedorSelect?.ID_TRIBUTARIO} disabled={true}/>
                    </Grid>  
                    <Grid item xs={12} sm={6} md={4} lg={1.5} xl={3} xxl={2}>
                      <Controls.InputComponent label="Razón social" name="USUARIO_ESTADO" value={resultProveedorSelect?.label} disabled={true}/>
                    </Grid>  
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                      <Controls.InputComponent label="Moneda" name="MONEDA" value={ listMonedas?.filter( moneda => moneda.value == dataCabecera?.ID_MONEDA ? moneda?.label : '')[0]?.label || ''} disabled={true}/>
                    </Grid> 
                  </Grid>
                </Box>
              </React.Fragment>
            </Paper>
          </Grid>
          {viewTableOrdenCompra &&
            <Grid item xs={12}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', marginTop: "30px" }} >
              <React.Fragment>                                      
                <Box >
                  <Controls.Title>Filtros de Búsqueda</Controls.Title>                                                 
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                      <Controls.InputComponent type="date" label="Desde" name="DESDE" onChange={(e) => handleInputChange(e)} value={form.DESDE}/>
                    </Grid>  
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                      <Controls.InputComponent type="date" label="Hasta" name="HASTA" onChange={(e) => handleInputChange(e)} value={form.HASTA}/>
                    </Grid>  
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2.5} xxl={2}>
                      <Controls.InputComponent label="Ingresa N° Orden" name="NRO_ORDEN" onChange={(e) => handleInputChange(e)} value={form.NRO_ORDEN} />
                    </Grid> 
                  </Grid>
                </Box>
                <br/>  
                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                  <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.CANCEL} 
                    onClick={() => {
                      setForm({DESDE: DateUtil.getFirstDate ,HASTA: DateUtil.getDateFormat(0), NRO_ORDEN: ''});
                      setFormulario({DESDE: DateUtil.getFirstDate ,HASTA: DateUtil.getDateFormat(0), NRO_ORDEN: ''});
                    }} 
                  />
                  <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} 
                    onClick={() => searchOrdenCompra(10, 0, proveedorSelect)}
                  />
                </Stack>
              </React.Fragment>
            </Paper>
            </Grid>
          }
        </DialogContent>
        {viewTableOrdenCompra &&
          <TableOrdenCompra
            listOrdenCompra={listOrdenCompra}
            setViewTableOrdenCompra={setViewTableOrdenCompra}
            setViewProductOrdenCompra={setViewProductOrdenCompra}
            setIdOrdenCompra={setIdOrdenCompra}
            paginationOrdenCompra={paginationOrdenCompra}
            listOrdenCompraDetalle={listOrdenCompraDetalle}
          />
        }
        {viewProductOrdenCompra &&
          <TableProductOrdenCompra
            searchOrdenCompra={searchOrdenCompra}
            productoSelect={productoSelect}
            idOrdenCompra={idOrdenCompra}
            list={list}
            setList={setList}
          />
        }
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
                if (viewTableOrdenCompra) {
                  handleClose();
                } else {
                  setViewTableOrdenCompra(true);
                  setViewProductOrdenCompra(false);
                }
              }}
            >
              Volver
            </Button>
            <Button
              className={"button-principal"}
              variant="contained"
              onClick={() => {
                if (viewTableOrdenCompra) {
                  setViewTableOrdenCompra(false);
                  setViewProductOrdenCompra(true);
                } else {
                  save(list)
                }
              }}
            >
              {viewTableOrdenCompra ? "ABRIR" : "ACEPTAR"}
            </Button>
          </Stack>
        </DialogActions>
      </BootstrapDialog>
    </>
  );
};

const TableOrdenCompra = ({ listOrdenCompra, setIdOrdenCompra, paginationOrdenCompra, listOrdenCompraDetalle }) => {
  const [ list, setList ] = useState([]);
  const [ pagination, setPagination ] = useState({ Total: 0 });
  const [ page, setPage ] = useState(0);
  const [ rowsPerPage, setRowsPerPage ] = useState(10);
  const [ color, setColor ] = useState(0);
  const classes = useStyles();

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    // search(newPage, rowsPerPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
    // search(page, event.target.value);
  };

  const HeaderTableOrdenCompra = [
    { name: 'N° ORDEN COMPRA'},
    { name: 'FECHA EMISIÓN'},
    { name: 'ESTADO'},
    { name: 'VALOR'}
  ]

  useEffect(() => {
    if (listOrdenCompra.length > 0 && listOrdenCompraDetalle.length > 0) {
      setList(listOrdenCompra);
    }
  }, [ listOrdenCompra, listOrdenCompraDetalle ])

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
                      HeaderTableOrdenCompra?.map( head => ( <TableCell align="left" key={head.name}>{head.name}</TableCell> ))
                    }
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(list?.length > 0 && listOrdenCompraDetalle.length > 0) ? list.map((row,i) => (
                    <TableRow 
                      key={row?.ID_ORDEN_COMPRA} 
                      sx={{ '&:last-child td, &:last-child th': { border: 0 } }} 
                      onClick={()=> {
                        setIdOrdenCompra(row?.ID_ORDEN_COMPRA);
                        setColor(row?.ID_ORDEN_COMPRA);
                      }} 
                      className={clsx(classes.input, {
                        [classes.activate]: (row?.ID_ORDEN_COMPRA == color ? true : false)
                      })}
                    >
                      <TableCell align="left">{row?.NRO_ORDEN_COMPRA}</TableCell>                  
                      <TableCell align="left">{row?.FECHA_REGISTRO}</TableCell>              
                      <TableCell align="left">{row?.ESTADO}</TableCell>
                      <TableCell align="left">{row?.VALOR}</TableCell>         
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell
                        p={10}
                        colSpan={HeaderTableOrdenCompra.length}
                        align="center"
                      >
                        No hay datos
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            {(paginationOrdenCompra?.Total || 0) > 0 && (
              <TablePagination
                component="div"
                count={paginationOrdenCompra.Total || 0}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            )}
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
};

const TableProductOrdenCompra = ({ idOrdenCompra, list, setList }) => {
  const [ cantidadRecibida, setCantidadRecibida ] = useState(0);
  const [ checkAll, setCheckAll ] = useState(false);
  const classes = useStyles();

  const loadList = (queryId, setList, id ) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: queryId,
      params: { ID_ORDEN_COMPRA: id },
      fnOk: (resp) => {
        setList(resp.dataList)
      },
    });
  };

  const handleInputTableChange = (e, index) => {
    const { name, checked } = e?.target;
    let new_list = [...list];
    new_list[index][name] = checked;
    let pendiente = new_list[index]['CANTIDAD_PENDIENTE']
    new_list[index]['C_RECIBIDA'] = checked ? Number(pendiente) : '0'
    setList(new_list);
  };

  const handleChangeCheckAll = (e) => {
    const { checked } = e?.target;
    let new_list = [...list];
    new_list.map( x => {
      x.CHECK_ORDEN = checked;
    })
    setCheckAll(checked);
    setList(new_list);
  }

  const handleInputChange = (e, index) => {
    const { name, value } = e.target;
    const newList = [...list];
    list[index][name] = (name === 'C_RECIBIDA') ? parseInt(value) : value;
    setList(newList)
  }

  const HeaderTableProductOrdenCompra = [
    { name: 'CÓDIGO'},
    { name: 'PRODUCTO'},
    { name: 'PRESENTACIÓN'},
    { name: 'C.PENDIENTE'},
    { name: 'PRECIO UNIT.'},
    { name: 'C.RECIBIDA'},
    { name: 'F.EST.ENTREGA'},
  ]

  useEffect(() => {
    loadList(176, setList, idOrdenCompra)
  }, []);
  
  return (
    <Paper sx={{ p: 2, display: "flex", flexDirection: "column", mt: 3 }}>
      <Box>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
                <TableHead className={"header-table"}>
                  <TableRow>
                    <TableCell align="center"> Todos <Controls.CheckComponent checked={checkAll || false} name="checkAll" onChange={handleChangeCheckAll}/> </TableCell>
                    {
                      HeaderTableProductOrdenCompra?.map( head => ( <TableCell align="left" key={head.name}>{head.name}</TableCell> ))
                    }
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(list?.length > 0) ? list.map((row,i) => (
                    <TableRow key={row?.ID_ORDEN_COMPRA_DETALLE} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} 
                      className={clsx(classes.input, {
                        [classes.activate]: (row?.CHECK_ORDEN)
                      })}
                    >
                      <TableCell align="left"><Controls.CheckComponent checked={row?.CHECK_ORDEN || false} name="CHECK_ORDEN" onChange={(e) => handleInputTableChange(e,i)}/> </TableCell>             
                      <TableCell align="left">{row?.CODIGO_SAP}</TableCell>                  
                      <TableCell align="left">{row?.NOMBRE_PRODUCTO}</TableCell>                  
                      <TableCell align="left">{'PRESENTACION'}</TableCell>                  
                      <TableCell align="left">{row?.CANTIDAD_PENDIENTE}</TableCell>
                      <TableCell align="left">{row?.PRECIO_UNITARIO}</TableCell>
                      <TableCell align="left">
                        <div className={classes.cantidadRecibida}>
                          <Controls.InputComponent
                            type='number'
                            name="C_RECIBIDA"
                            value={ row?.C_RECIBIDA || 0 }
                            onChange={(e) => handleInputChange(e, i)}
                            required
                          />
                        </div>
                      </TableCell>
                      <TableCell align="left">{row?.FECHA_ESTIMADA_ENTREGA}</TableCell>              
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
          </Grid>
        </Grid>
      </Box>
    </Paper>
  )
}

export default OperacionLogisticaOCompraDetailPage;
