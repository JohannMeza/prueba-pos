import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory } from 'react-router-dom';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid} from '@mui/material';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { useForm } from '../../../../hooks/useForm';
import { UserUtil } from '../../../../util/UserUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { DateUtil } from '../../../../util/DateUtil';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { makeStyles } from '@material-ui/core/styles';
import { MessageUtil } from '../../../../util/MessageUtil';

const useStyles = makeStyles({
  operacionesContainer: {
    width: '100%',
    // height: "42px",
    // backgroundColor: 'red',
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 15px",
    margin: "30px 0"
  },
  operacion: {
    // width: "200px",
    // backgroundColor: "purple",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    
  },
  number: {
    width: "60px",
    fontSize: "40px",
    fontWeight: "bold",
    display: "inline-block",
    color: "#01208b",
    // backgroundColor: "yellow",
  },
  op: {
    // width: "55%",
    // height: "42px",
    textAlign: "center",
    display: "flex",
    flexDirection: 'column',
    alignContent: "center",
    alignItems: "center",
    color: "#01208b",
    // backgroundColor: "green",
    padding: 0,
    margin: 0
  },
  text: {
    padding: 0,
    margin: 0,
    // backgroundColor: "white",
  },
  textT: {
    padding: 0,
    margin: 0,
    // backgroundColor: "blue",
  },
  tienda: {
    width: "180px",
  },
  proveedor: {
    width: "250px",
  }
});

export const OperacionLogisticaAdminPage = memo(() => {
  //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
  const { setLoader } = useContext(Context);
  const [ form, setForm ] = useState({DESDE: DateUtil.getFirstDate ,HASTA: DateUtil.getDateFormat(0), ID_TIENDA: '', ID_PROVEEDOR: '', ID_ESTADO: ''});
  const [ proveedores, setProveedores ] = useState([]);
  const [ tiendas, setTiendas ] = useState([]);
  const [ estados, setEstados ] = useState([]);
  const [ list, setList ] = useState([]);
  const [ listBack, setListBack ] = useState([]);
  const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );
  const [ checkAll, setCheckAll ] = useState(false);
  const [ confirmDialog, setConfirmDialog ] = useState({ isOpen: false, title: '', subTitle: '' });
  const [ proveedorSelect, setProveedorSelect ] = useState(0);
  const [ canjeTotal, setCanjeTotal ] = useState(0);

  const handleInputChange = ({ target }) => {
    setForm({...form, [target.name]: (target.type == 'checkbox' || target.type == 'radio') ? target.checked : target.value});

    if(target.name == 'HASTA') {
      if (target.value < form?.DESDE) {
        setForm({...form, HASTA: DateUtil.getDateFormat('YYYY-MM-DD')})
        return MessageUtil("warning","Alerta", "La fecha Hasta no puede ser menor a la fecha Desde!");
      }
    }
  }

  const reset = () => {
    setForm({DESDE: DateUtil.getFirstDate ,HASTA: DateUtil.getDateFormat(0), ID_TIENDA: '', ID_PROVEEDOR: '', ID_ESTADO: ''});
    setProveedorSelect(0);
    if (tiendas.length === 1) {
      setForm({DESDE: DateUtil.getFirstDate ,HASTA: DateUtil.getDateFormat(0), ID_PROVEEDOR: '', ID_ESTADO: '',  ID_TIENDA: tiendas[0].value})
    }
  }
  
  const handleChangeCheckAll = (e) => {
    const { checked } = e?.target;
    let new_list = [...list];
    new_list.map( x => {
      x.CHECK_ORDEN = checked;
    })
    setCheckAll(checked);
    setList(new_list);
  }

  const canjeTotalSum = () => {
    setCanjeTotal(0);
    list.forEach(document => {
      if (document?.CHECK_ORDEN)    
        setCanjeTotal(canjeTotal => (canjeTotal + document.TOTAL))
    })
  }

  const handleChangeCheck = (e, index) => {
    const { name, checked } = e?.target;
    let new_list = [...list];
    new_list[index][name] = checked;
    setList(new_list);
    canjeTotalSum()
  };

  const loadTiendas = () => {
      LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
          queryId: 22,
          fnOk: (resp) => {
            setTiendas(resp.dataList);
          }
      });  
  }

  const loadProveedor = () => {
    LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
        queryId: 167,
        fnOk: (resp) => {
          setProveedores(resp.dataList);
        }
    });
  }

  const loadEstados = () => {
      LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
          queryId: 247,
          fnOk: (resp) => {
              setEstados(resp.dataList);
          }
      });
  }

  const searchSolicitudCompra = (rowsPerPage, page) => {
    setLoader(true);  
    console.log({...form});
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 170,
      IsPaginated: true,
      StartRow: rowsPerPage,
      EndRow: page,
      OrderBy: '',
      params: {...form, ID_USER: UserUtil.getUserId()},
      // params: {...form, ID_USER: 4},
      fnOk: (resp) => {
        setList(resp.dataList);
        setListBack(resp.dataList);
        setPagination({total: resp.total, page, rowsPerPage});      
        setLoader(false);
      }
    });
  }

  const onChangePage = (ev, page) => {
      searchSolicitudCompra(pagination.rowsPerPage, page);
  }

  const onChangeRow = (ev) => {
      searchSolicitudCompra(ev?.target?.value, 0);
  }

  useEffect( () => {
    loadTiendas();
    loadProveedor();
    loadEstados();
    searchSolicitudCompra(pagination.rowsPerPage, pagination.page);
  }, [])

  useEffect(() => {
    if (tiendas.length === 1) {
      setForm({...form, ID_TIENDA: tiendas[0].value})
    }
  }, [tiendas])
  
  return (
    <>
      <Grid container spacing={3} >            
        <Grid item xs={12}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
            <React.Fragment>                                      
              <Box >
                <Controls.Title>Filtros de Búsqueda</Controls.Title>                                                 
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.SelectComponent label="Tienda" list={tiendas} name="ID_TIENDA" onChange={handleInputChange} value={form?.ID_TIENDA}/>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.InputComponent type="date" label="Desde" name="DESDE" max={form.HASTA} onChange={handleInputChange} value={form?.DESDE}/>
                  </Grid>  
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.InputComponent type="date" label="Hasta" name="HASTA" min={form.DESDE} onChange={handleInputChange} value={form?.HASTA}/>
                  </Grid>  
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.SearchComponent
                      label="Proveedor"
                      name="ID_PROVEEDOR"
                      list={proveedores || []}
                      value={proveedorSelect}
                      onChange={(e, newva) => {
                        setProveedorSelect(e.target.value)
                        handleInputChange(e)
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.SelectComponent label="Estado" list={estados} name="ID_ESTADO" onChange={handleInputChange} value={form?.ID_ESTADO}/>
                  </Grid>
                </Grid>
              </Box>
              <br/>  
              <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.CANCEL} onClick={reset} />
                <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => searchSolicitudCompra(pagination.rowsPerPage, pagination.page)} />
              </Stack>
            </React.Fragment>
          </Paper>
          <br/>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
            <React.Fragment>
              <TableSolicitudCompra 
                title="Listado de ingreso"
                data={list} 
                setData={setList} 
                listBack={listBack}
                total={pagination.total} 
                rowsPerPage={pagination.rowsPerPage} 
                page={pagination.page}
                onChangePage={onChangePage}
                onChangeRow={onChangeRow}
                onCheckAll={handleChangeCheckAll}
                onChangeCheck={handleChangeCheck}
                checkAll={checkAll}
                filter={form}
                canjeTotal={canjeTotal}
              />
            </React.Fragment>
            <Controls.ConfirmComponent confirmDialog={confirmDialog} setConfirmDialog={setConfirmDialog}/>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
});

// const TableSolicitudCompra = ({title, data, rowsPerPage, page, total, onChangePage, onChangeRow, checkAll, onCheckAll, onChangeCheck, handleDelete, loadList,setData, setProductsTable }) => {
const TableSolicitudCompra = ({title, data, setData, listBack, rowsPerPage, page, total, onChangePage, onChangeRow, checkAll, onCheckAll, onChangeCheck, filter }) => {
  const [idRow, setIdRow] = useState(0);
  const [caso, setCaso] = useState('');
  const [estadoGuardado, setEstadoGuardado] = useState(0);
  const [estadoProcesado, setEstadoProcesado] = useState(0);
  const [estadoAnulado, setEstadoAnulado] = useState(0);
  const { push } = useHistory();
  const classes = useStyles();

  const searchReportIngresoMercaderia = () => {       
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_URL_REPORT_BASE(),
      queryId: 254,
      params: {...filter, ID_USER: UserUtil.getUserId()},
      fnOk: (resp) => {
        console.log(resp);
        const link = document.createElement('a');
        link.href = resp?.mime + resp?.base64;
        link.download = resp?.fileName;
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
      }
    });
  };

  const ordenamiento = ({target}) => {
    let i = 0;
    const orderRow = [];
    const index = [];
    let column = [];

    if (caso == target.innerText) {
      setData(listBack);
      return setCaso('')
    }
    setCaso(target.innerText)

    switch (target.innerText) {
      case "N° DOCUMENTO":
        
        column = data?.map(objeto => objeto?.CORRELATIVO);
        
        while (i < data.length) {
          data?.map((objeto, ind) => {
            if(objeto.CORRELATIVO === column.sort()[i]) {
              if (!index.includes(ind)) {
                orderRow.push({...objeto});
                index.push(ind)
              }
            }
          })
          i++
        }
        setData(orderRow);
          
        break;
        
      case "TIENDA":
        
        column = data?.map(objeto => objeto?.DESCRIPCION_DETALLADA);
        
        while (i < data.length) {
          data?.map((objeto, ind) => {
            if(objeto.DESCRIPCION_DETALLADA === column.sort()[i]) {
              if (!index.includes(ind)) {
                orderRow.push({...objeto});
                index.push(ind)
              }
            }
          })
          i++
        }
        setData(orderRow);
        break;

      case "FECHA EMISIÓN":

        column = data?.map(objeto => DateUtil.momentToValueFormat(objeto?.FECHA_EMITIDO,'YYYYMMDDHHmm'));
        
        while (i < data.length) {
          data?.map((objeto, ind) => {
            if(DateUtil.momentToValueFormat(objeto?.FECHA_EMITIDO,'YYYYMMDDHHmm') === column.sort()[i]) {
              if (!index.includes(ind)) {
                orderRow.push({...objeto});
                index.push(ind)
              }
            }
          })
          i++
        }
        setData(orderRow);
        break;

      case "PROVEEDOR":
        column = data?.map(objeto => objeto?.RAZON_SOCIAL);
        
        while (i < data.length) {
          data?.map((objeto, ind) => {
            if(objeto.RAZON_SOCIAL === column.sort()[i]) {
              if (!index.includes(ind)) {
                orderRow.push({...objeto});
                index.push(ind)
              }
            }
          })
          i++
        }
        setData(orderRow);
        break;

      case "ESTADO":
        column = data?.map(objeto => objeto?.D_ESTADO);
        
        while (i < data.length) {
          data?.map((objeto, ind) => {
            if(objeto.D_ESTADO === column.sort()[i]) {
              if (!index.includes(ind)) {
                orderRow.push({...objeto});
                index.push(ind)
              }
            }
          })
          i++
        }
        setData(orderRow);
        break;
    }
  }

  const openRow = (id) => {
    if (idRow == id) {
      updateSolicitud(id)
    }
    setIdRow(id)
  }

  const handleChangePage = (event, newPage) => {
      if(onChangePage){
      onChangePage(event, newPage);
      }
  };

  const handleChangeRowsPerPage = (event) => {
      if(onChangeRow){
      onChangeRow(event);
      }
  };

  const handleInputTableChange = (e, index) => {
    if(onChangeCheck){
        onChangeCheck(e, index);
    }
  };

  const handleChangeCheckAll = (e) => {
    if(onCheckAll){
        onCheckAll(e);
    }
  }

  const headTable = [  
      // { name: 'NRO DE INGRESO GENERADO'},
      { name: 'N° DOCUMENTO'},
      { name: 'TIENDA'},
      { name: 'FECHA EMISIÓN'},
      { name: 'PROVEEDOR'},                 
      { name: 'ESTADO'},
      { name: 'ACCIONES'}
  ];

  const newSolicitud = () => push(`/almacen/operacion-logistica/operacion-logistica/new`);
  const updateSolicitud = (id) => push(`/almacen/operacion-logistica/operacion-logistica/${id}`);

  useEffect(() => {
    setEstadoGuardado(0);
    setEstadoProcesado(0);
    setEstadoAnulado(0);
    data?.map( registro => {
      setEstadoGuardado( registro?.D_ESTADO === "GUARDADO" ? (estadoGuardado) => estadoGuardado + 1 : (estadoGuardado) => estadoGuardado + 0)
      setEstadoProcesado( registro?.D_ESTADO === "PROCESADO" ? (estadoProcesado) => estadoProcesado + 1 : (estadoProcesado) => estadoProcesado + 0)
      setEstadoAnulado( registro?.D_ESTADO === "ANULADO" ? (estadoAnulado) => estadoAnulado + 1 : (estadoAnulado) => estadoAnulado + 0)
    })
  }, [data])

  return (
    <Box sx={{ width: '100%' }}>  
      <Controls.Title>{title}</Controls.Title>
      <section className={classes.operacionesContainer}>
        <article className={classes.operacion}>
          <span className={classes.number}>{estadoGuardado < 10 ? `0${estadoGuardado}` : estadoGuardado}</span>
          <div className={classes.op}>
            <p className={classes.text}>Operaciones</p>
            <h4 className={classes.textT}>POR PROCESAR</h4>
          </div>
        </article>
        <article className={classes.operacion}>
          <span className={classes.number}>{estadoProcesado < 10 ? `0${estadoProcesado}` : estadoProcesado}</span>
          <div className={classes.op}>
            <p className={classes.text}>Operaciones</p>
            <h4 className={classes.textT}>PROCESADAS</h4>
          </div>
        </article>
        <article className={classes.operacion}>
          <span className={classes.number}>{estadoAnulado < 10 ? `0${estadoAnulado}` : estadoAnulado}</span>
          <div className={classes.op}>
            <p className={classes.text}>Operaciones</p>
            <h4 className={classes.textT}>ANULADAS</h4>
          </div>
        </article>
      </section>
      <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">
        <Controls.ButtonComponent title="DESCARGAR" className={"button-secondary"} icon={ICON.FILE_DOWNLOAD} onClick={searchReportIngresoMercaderia} />
        <Controls.ButtonComponent title="NUEVO" className="button-blue" icon={ICON.ADD} 
          onClick={() => {
            newSolicitud();
          }} />
      </Stack>
      <br/>     
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} size="small">
          <TableHead className={"header-table"}>
            <TableRow>
              <TableCell align="center"> Todos <Controls.CheckComponent checked={checkAll || false} name="checkAll" onChange={handleChangeCheckAll}/> </TableCell>
              {
                headTable?.map( head => ( <TableCell align="left" key={head.name} onClick={(e) => ordenamiento(e)}>{head.name}</TableCell> ))
              }
            </TableRow>
          </TableHead>
          <TableBody>
          {(data?.length > 0) ? data.map((row,i) => (
            <TableRow key={row?.ID_OPERACION_LOGISTICA} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
              <TableCell align="left"><Controls.CheckComponent checked={row?.CHECK_ORDEN || false} name="CHECK_ORDEN" onChange={(e) => handleInputTableChange(e,i)}/> </TableCell>             
              <TableCell align="left" onClick={() => openRow(row?.ID_OPERACION_LOGISTICA)} >{row?.CORRELATIVO}</TableCell>                  
              <TableCell align="left" onClick={() => openRow(row?.ID_OPERACION_LOGISTICA)}  className={classes.tienda}>{row?.DESCRIPCION_DETALLADA}</TableCell>
              <TableCell align="left" onClick={() => openRow(row?.ID_OPERACION_LOGISTICA)} >{`${row?.FECHA_EMISION}`}</TableCell>              
              <TableCell align="left" onClick={() => openRow(row?.ID_OPERACION_LOGISTICA)} >{row?.RAZON_SOCIAL}</TableCell>
              <TableCell align="left" onClick={() => openRow(row?.ID_OPERACION_LOGISTICA)} >{row?.D_ESTADO}</TableCell>
              <TableCell align="left" onClick={() => openRow(row?.ID_OPERACION_LOGISTICA)} >                    
                <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                  <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} 
                    onClick={() => {
                      updateSolicitud(row?.ID_OPERACION_LOGISTICA)
                    }}
                  />
                </Stack>
              </TableCell>
            </TableRow>
          )) : (
            <TableRow>
              <TableCell
                p={10}
                colSpan={headTable?.length + 1}
                align="center"
              >
                No hay datos
              </TableCell>
            </TableRow>
          )}
          </TableBody>
        </Table>
      </TableContainer>
      {(total || 0) > 0 && (
        <TablePagination  
          component="div"        
          count={total || 0}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}
    </Box>
  );
}
