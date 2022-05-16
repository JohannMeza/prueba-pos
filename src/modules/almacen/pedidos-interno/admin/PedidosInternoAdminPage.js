import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory } from 'react-router-dom';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid} from '@mui/material';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { MessageUtil } from '../../../../util/MessageUtil';
import { useForm } from '../../../../hooks/useForm';
import { UserUtil } from '../../../../util/UserUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { DateUtil } from '../../../../util/DateUtil';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { makeStyles } from '@material-ui/core/styles';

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
  }
});

export const PedidosInternoAdminPage = memo(() => {
  const { setLoader } = useContext(Context);
  // const [ form, setForm ] = useState({DESDE: DateUtil.getFirstDate ,HASTA: DateUtil.getDateFormat(0), ID_TIENDA: '', ID_AREA: '', ID_ESTADO: ''});
  const [ form, setForm ] = useState({DESDE: DateUtil.getFirstDate ,HASTA: DateUtil.getDateFormat(0), ID_TIENDA: '', ID_AREA: '', ID_ESTADO: 2});
  const [ tiendas, setTiendas ] = useState([]);
  const [ areas, setAreas ] = useState([]);
  const [ estados, setEstados ] = useState([]);
  const [ list, setList ] = useState([]);
  const [ listBack, setListBack ] = useState([]);
  const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );
  const [ confirmDialog, setConfirmDialog ] = useState({ isOpen: false, title: '', subTitle: '' });


  const reset = () => {
    setForm({DESDE: DateUtil.getFirstDate ,HASTA: DateUtil.getDateFormat(0), ID_TIENDA: '', ID_AREA: '', ID_ESTADO: ''});
    
    if (tiendas.length === 1) {
      setForm({DESDE: DateUtil.getFirstDate ,HASTA: DateUtil.getDateFormat(0), ID_AREA: '', ID_ESTADO: '',  ID_TIENDA: tiendas[0].value})
    }
  }

  const loadTiendas = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 22,
      fnOk: (resp) => {
        setTiendas(resp.dataList);
        if (resp.dataList?.length === 1) {
          setForm({...form, ID_TIENDA: resp.dataList[0].value})
        }
      }
    });  
  }

  const searchAreabyTienda = (ID_TIENDA) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 152,
      params: {ID_TIENDA},
      fnOk: (resp) => {
          setAreas(resp.dataList);
      }
    });
};

  const loadAreas = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 90,
      fnOk: (resp) => {
        setAreas(resp.dataList);
      }
    });
  }

  const loadEstados = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 147,
      fnOk: (resp) => {
        setEstados(resp.dataList);
      }
    });
  }

  const handleInputChange = ({ target }) => {
    setForm({...form, [target.name]: (target.type == 'checkbox' || target.type == 'radio') ? target.checked : target.value});

    if(target.name == 'HASTA') {

      if (target.value < form?.DESDE) {
        setForm({...form, HASTA: DateUtil.getDateFormat('YYYY-MM-DD')})
        return MessageUtil("warning","Alerta", "La fecha Hasta no puede ser menor a la fecha Desde!");
      }
    }
  }

  const searchPedidoInterno = (rowsPerPage, page) => {
    // setContext({...context, loader: true});
    console.log(form);
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 194,
      IsPaginated: true,
      StartRow: rowsPerPage,
      EndRow: page,
      OrderBy: '',
      params: {...form, ID_USER: UserUtil.getUserId()},
      fnOk: (resp) => {
        setList(resp.dataList);
        setListBack(resp.dataList);
        setPagination({total: resp.total, page, rowsPerPage});      
        setLoader(false);
      }
    });
  }

  const onChangePage = (ev, page) => {
      searchPedidoInterno(pagination.rowsPerPage, page);
  }

  const onChangeRow = (ev) => {
      searchPedidoInterno(ev?.target?.value, 0);
  }

  useEffect( () => {
    loadTiendas();
    loadAreas();
    loadEstados();
    searchPedidoInterno(pagination.rowsPerPage, pagination.page);
    setForm({...form, ID_ESTADO: 2})
  }, [])

  useEffect(() => {       
    searchAreabyTienda(form.ID_TIENDA);
  }, [form.ID_TIENDA]);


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
                    <Controls.SelectComponent label="Tienda" list={tiendas} name="ID_TIENDA" onChange={handleInputChange} value={form.ID_TIENDA}/>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.InputComponent type="date" label="Desde" name="DESDE" max={form.HASTA} onChange={handleInputChange} value={form.DESDE}/>
                  </Grid>  
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.InputComponent type="date" label="Hasta" name="HASTA" min={form.DESDE} onChange={handleInputChange} value={form.HASTA}/>
                  </Grid>  
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.SelectComponent label="Area" list={areas} name="ID_AREA" onChange={handleInputChange} value={form.ID_AREA}/>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.SelectComponent label="Estado" list={estados} name="ID_ESTADO" onChange={handleInputChange} value={form.ID_ESTADO}/>
                  </Grid>
                </Grid>
              </Box>
              <br/>  
              <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.CANCEL} onClick={reset} />
                <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => {
                  searchPedidoInterno(pagination.rowsPerPage, pagination.page);
                  // setForm({...form, ID_ESTADO: 2});
                }}
                 />
              </Stack>
            </React.Fragment>
          </Paper>
          <br/>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
            <React.Fragment>
              <TablePedidoInterno 
                title="Lista de Pedido"
                data={list} 
                setData={setList} 
                listBack={listBack}
                total={pagination.total} 
                rowsPerPage={pagination.rowsPerPage} 
                page={pagination.page}
                onChangePage={onChangePage}
                onChangeRow={onChangeRow}
                filter={form}
              />
            </React.Fragment>
            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center" mt={10}>
              <Controls.ButtonComponent title="VOLVER" className="button-secondary" icon={ICON.BACK} />
            </Stack>
            <Controls.ConfirmComponent confirmDialog={confirmDialog} setConfirmDialog={setConfirmDialog}/>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
});

const TablePedidoInterno = ({title, data, setData, listBack, rowsPerPage, page, total, onChangePage, onChangeRow, filter }) => {
  const [list, setList] = useState([]);
  const [idRow, setIdRow] = useState(0);
  const [caso, setCaso] = useState('');
  const [estadoGuardado, setEstadoGuardado] = useState(0);
  const [estadoProcesado, setEstadoProcesado] = useState(0);
  const [estadoAnulado, setEstadoAnulado] = useState(0);
  const { push } = useHistory();
  const classes = useStyles();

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
      case "NUMERACION":
        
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
        
      case "FECHA EMISIÓN":

        column = data?.map(objeto => DateUtil.momentToValueFormat(objeto?.FECHA_CREACION,'YYYYMMDDHHmm'));
        
        while (i < data.length) {
          data?.map((objeto, ind) => {
            if(DateUtil.momentToValueFormat(objeto?.FECHA_CREACION,'YYYYMMDDHHmm') === column.sort()[i]) {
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

      case "AREA":
        
        column = data?.map(objeto => objeto?.AREA);
        
        while (i < data.length) {
          data?.map((objeto, ind) => {
            if(objeto.AREA === column.sort()[i]) {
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

      case "FECHA ULT. MODIFIC.":
        column = data?.map(objeto => objeto?.FECHA_MODIFICACION);
        
        while (i < data.length) {
          data?.map((objeto, ind) => {
            if(objeto.FECHA_MODIFICACION === column.sort()[i]) {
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
        column = data?.map(objeto => objeto?.ESTADO);
        
        while (i < data.length) {
          data?.map((objeto, ind) => {
            if(objeto.ESTADO === column.sort()[i]) {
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

      default:
        break;
    }
  }

  const openRow = (id) => {
    if (idRow == id) {
      updateSolicitud(id)
    }
    setIdRow(id)
  }

  const headTable = [  
      { name: 'NUMERACION'},
      { name: 'FECHA EMISIÓN'},
      { name: 'AREA'},
      { name: 'FECHA ULT. MODIFIC.'},                 
      { name: 'ESTADO'},
      { name: 'ACCIONES'}
  ];

  const searchReportPedidoInterno = () => {       
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_URL_REPORT_BASE(),
      queryId: 258,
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

  const newSolicitud = () => push(`/almacen/pedido-interno/pedido-interno/new`);
  const updateSolicitud = (id) => push(`/almacen/pedido-interno/pedido-interno/${id}`);

  useEffect(() => {
    setEstadoGuardado(0);
    setEstadoProcesado(0);
    setEstadoAnulado(0);
    data?.map( registro => {
      setEstadoGuardado( registro?.ESTADO === "GUARDADO" ? (estadoGuardado) => estadoGuardado + 1 : (estadoGuardado) => estadoGuardado + 0)
      setEstadoProcesado( registro?.ESTADO === "PROCESADO" ? (estadoProcesado) => estadoProcesado + 1 : (estadoProcesado) => estadoProcesado + 0)
      setEstadoAnulado( registro?.ESTADO === "ANULADO" ? (estadoAnulado) => estadoAnulado + 1 : (estadoAnulado) => estadoAnulado + 0)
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
        <Controls.ButtonComponent title="DESCARGAR" className={"button-secondary"} icon={ICON.FILE_DOWNLOAD} onClick={searchReportPedidoInterno} />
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
              {
                headTable?.map( head => ( <TableCell align="left" key={head.name} onClick={(e) => ordenamiento(e)}>{head.name}</TableCell> ))
              }
            </TableRow>
          </TableHead>
          <TableBody>
          {(data?.length > 0) ? data.map((row,i) => (
            <TableRow key={row?.ID_PEDIDO_INTERNO} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} onClick={() => openRow(row?.ID_PEDIDO_INTERNO)} >
              <TableCell align="left">{row?.CORRELATIVO}</TableCell>                  
              {/* <TableCell align="left">{`${row?.FECHA_PROCESO} ${row?.TIME_PROCESADO}`}</TableCell>               */}
              <TableCell align="left">{`${row?.FECHA_PROCESO}`}</TableCell>              
              <TableCell align="left">{row?.AREA}</TableCell>              
              {/* <TableCell align="left">{`${row?.FECHA_MODIFICADO || "-"} ${row?.TIME_MODIFICADO || " "}`}</TableCell> */}
              <TableCell align="left">{`${row?.FECHA_MODIFICADO || "-"}`}</TableCell>
              <TableCell align="left">{row?.ESTADO}</TableCell>
              <TableCell align="left">                    
                <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                  <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} 
                    onClick={() => {
                      updateSolicitud(row?.ID_PEDIDO_INTERNO)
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