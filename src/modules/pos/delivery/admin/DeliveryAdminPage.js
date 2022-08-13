import React, { useEffect,useState,useContext, memo } from 'react';
import { useHistory  } from 'react-router-dom';
import { Table, TableCell, Stack, TableRow, Box, Grid, ButtonGroup, Typography, TableContainer, TableBody } from '@mui/material';
import { useForm } from '../../../../hooks/useForm';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';
import { List_Filtros } from "../../../../constants/combosConstants";
import CardPedidoComponent from "../../../../framework/components/form/card/CardPedidoComponent";
import FooterComponent from './FooterComponent';

export const DeliveryAdminPage = memo(() => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const { setLoader } = useContext(Context);
    const [ form, handleInputChange, reset, setData ] = useForm({ID_TIPO_LISTADO:1, ID_TIPO_FILTRO: 1, NUMERO_CUENTA: '', ID_TIPO_ORDEN: 1});
    const [openModal, setOpenModal] = useState(null); // modal
    const [typeTecladoNumerico, setTypeTecladoNumerico] = useState("number"); // typo de teclado numerico o decimal
    const [nameInputNumeric, setNameInputNumeric] = useState(null); // name del input
    const [ list, setList ] = useState([]);
    const [ pedido, setPedidos] = useState([]);
    const [ totalPedido, setTotalPedidos] = useState(0);


    const [estadosCanal, setEstadosCanal] = useState({})

    const changeTipoListado = (ID_TIPO_LISTADO) => {
        setData({...form, ID_TIPO_LISTADO: ID_TIPO_LISTADO});
        getEstadoPedidos(ID_TIPO_LISTADO);
    }; 

    const handleOpenModal = (value, type) => {
        setNameInputNumeric(value); // name del input
        setOpenModal(true); // modal true o false
        setTypeTecladoNumerico(type); // tipo de teclado default es number
    };

    const getEstadoPedidos = (ID = form.ID_TIPO_LISTADO) => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 376,
            params: { ID_TIPO_LISTADO: ID },
            fnOk: (resp) => {         
                let hash = {};
                let cantidad = resp.dataObject.CANTIDAD ? JSON.parse(resp.dataObject.CANTIDAD) : []
                let estadosAll = resp.dataObject.ESTADOS ? JSON.parse(resp.dataObject.ESTADOS) : []
                cantidad.forEach(el => hash[el.ID_ESTADO] = el.CANT)

                setEstadosCanal({
                    TOTAL: 0,
                    ESTADOS: estadosAll,
                    CANTIDAD: hash
                })

                setLoader(false);
            }
        });
    };

    const searchPedidos = () => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 352,
            params: {...form},
            fnOk: (resp) => {       
                setPedidos(resp.dataList);
                setTotalPedidos(resp.dataList.length)
                setLoader(false);
            }
        });
    };


    useEffect(() => {           
        searchPedidos();
        getEstadoPedidos()
    }, []);

    useEffect(() => {       
        searchPedidos();
    }, [form.ID_TIPO_LISTADO, form.ID_TIPO_ORDEN, form.NUMERO_CUENTA]);
    
    useEffect(() => {       
        if (Object.entries(estadosCanal).length !== 0) return  
    }, [estadosCanal]);

    return (
        <IndexLayout footerBar={<FooterComponent />}>
            <Grid container spacing={2}>
            {/* sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} */}
                <Grid item xs={12}>
                    <Box>
                        <Grid container spacing={1}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3} >                                
                                <ButtonGroup variant="contained" aria-label="outlined primary button group" sx={{ width: '100%',textAlign: 'center',display: 'flex',flexDirection: 'row',}}>
                                    <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4} >
                                        <Controls.ButtonComponent title="PEDIDOS" className={(form.ID_TIPO_LISTADO == 1 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                                        onClick={() => changeTipoListado(1)}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                        <Controls.ButtonComponent title="SALÓN" className={(form.ID_TIPO_LISTADO == 2 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                                        onClick={() => changeTipoListado(2)}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                        <Controls.ButtonComponent title="DIFERIDOS" className={(form.ID_TIPO_LISTADO == 3 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                                        onClick={() => changeTipoListado(3)}/>
                                    </Grid>
                                </ButtonGroup>
                            </Grid>                                                                                  
                            <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
                                <Controls.SelectComponent className="css-bg-white" label="" list={List_Filtros.Vitrina} name="ID_TIPO_ORDEN" primaryItem="ORDENAR POR..." onChange={handleInputChange} value={form.ID_TIPO_ORDEN}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={5} lg={4} xl={4} xxl={4}>
                                <Controls.InputSearchComponent 
                                    label="Ingresa número de cuenta" 
                                    name="NUMERO_CUENTA" 
                                    onChange={handleInputChange} 
                                    value={form.NUMERO_CUENTA} 
                                    icon={ICON.SEARCH}
                                    onClick={() => handleOpenModal("NUMERO_CUENTA")}
                                    />
                            </Grid>
                        </Grid>
                    </Box>
                </Grid>

                <Grid item xs={12}>
                    <Stack direction="row" spacing={2} alignItems="center" className="color-principal" sx={{ padding: "0 20px" }}>
                        <Box>{totalPedido} pedidos ingresos</Box>
                        
                        {
                            (Object.entries(estadosCanal).length !== 0 && estadosCanal.ESTADOS) && estadosCanal.ESTADOS.map((el, index) => 
                                <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }} key={index}>
                                    <Box sx={{ p: 1 }} className="css-bg-celeste">{estadosCanal.CANTIDAD[el.ID_ESTADO] || 0}</Box>
                                    <Box>{el.DESCRIPCION}</Box>
                                </Box>
                            )
                        }
                    </Stack>
                </Grid>

                <Grid item xs={12}>
                    <TableListaPedidos                
                        title = "Ajuste Diario"
                        data = {pedido}
                    />
                </Grid>
            </Grid>

            {nameInputNumeric && openModal && (
            <ModalSearchCuenta
                openModalTecladoNumerico={openModal}
                setOpenModalTecladoNumerico={setOpenModal}
                type={typeTecladoNumerico}
                formNumeric={form}
                setFormNumeric={setData}
                nameInputNumeric={nameInputNumeric}
                setNameInputNumeric={setNameInputNumeric}
                />
            )}
        </IndexLayout>
    );
});

const TableListaPedidos = ({title, rowsPerPage, page, total, onChangePage, onChangeRow, filter, data}) => {
    const { push } = useHistory();
    const { setLoader } = useContext(Context);
    const _new = () => {
        localStorage.setItem('id', '');
        push(`/almacen/ajuste-diario/ajuste-diario`);
    };

    const update = (id) => {
        localStorage.setItem('id', `${id}`);
        push(`/almacen/ajuste-diario/ajuste-diario/${id}`);
    };

    const dirigirPedidos = (row) => {
        if (row.ID_ESTADO === 5) {
            push(`/pos/delivery/delivery-pagos-pedido/${row.ID_PEDIDO}`);
        }  else if (row.ID_ESTADO === 7) {
            push(`/pos/delivery/delivery-pedido-anulado/${row.ID_PEDIDO}`);
        } else {
            push(`/pos/delivery/delivery-toma-pedido/${row.ID_PEDIDO}`);
        }
    }

    return (
        <Box sx={{ width: '100%', overflow: "auto", height: "520px" }} className="scrollbar-box">
        {(data?.length > 0) ? data.map((row,i) => (
            <Box sx={{ padding: "5px",paddingBottom: 1}} key={i} onClick={() => dirigirPedidos(row)}>
                <CardPedidoComponent idx={i} row={row}/>
            </Box>                                       
        )) : (
            <TableContainer>
                <Table>
                    <TableBody>
                        <TableRow>
                            <TableCell p={10} colSpan={12} align="center">
                            No existen resultados en la búsqueda realizada
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>
            )}
        </Box>
    )
}

const numbers = [
    { id: "NUMBER", value: "7" },
    { id: "NUMBER", value: "8" },
    { id: "NUMBER", value: "9" },
    { id: "NUMBER", value: "4" },
    { id: "NUMBER", value: "5" },
    { id: "NUMBER", value: "6" },
    { id: "NUMBER", value: "1" },
    { id: "NUMBER", value: "2" },
    { id: "NUMBER", value: "3" },
    { id: "NUMBER", value: "0" },
]

const ModalSearchCuenta = ({ 
    openModalTecladoNumerico: openModal, 
    setOpenModalTecladoNumerico: setOpenModal,
    type = "number",
    formNumeric,
    setFormNumeric,
    nameInputNumeric,
    setNameInputNumeric,
 }) => {
    const [enteredNumber, setEnteredNumber] = useState();
    const actionTeclas = (value, number) => {
      if (value === "NUMBER") {
        if (type === "number") {
          let numeroEntero = enteredNumber
          setEnteredNumber(numeroEntero.toString() + number)
        }
  
        if (type === "decimal") {
          const unirTodosNumeros = enteredNumber.split(".").join("") + number;
          let separarNumerosBeforePoint = unirTodosNumeros.split("")
    
          if (separarNumerosBeforePoint[0] === "0") {
            separarNumerosBeforePoint = separarNumerosBeforePoint.slice(1, unirTodosNumeros.split("").length - 2).join("")
          } else {
            separarNumerosBeforePoint = separarNumerosBeforePoint.slice(0, unirTodosNumeros.split("").length - 2).join("")
          }
    
          let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(unirTodosNumeros.split("").length - 2, unirTodosNumeros.split("").length).join("")
          let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint;
    
          setEnteredNumber(numeroFinal)
        }
      }
    }
  
    const handleDelete = () => {
      if (type === "number") {
        const arrNumbers = enteredNumber.toString().split("");
        arrNumbers.splice(-1, 1)
        setEnteredNumber(arrNumbers.join("") || "")
      }
  
      if (type === "decimal") {
        const unirTodosNumeros = enteredNumber.split(".").join("");
        let longTotal = unirTodosNumeros.split("").length;
        let separarNumerosBeforePoint = unirTodosNumeros.split("").slice(0, longTotal - 3).join("") || "0"
    
        let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(longTotal - 3, longTotal)
        separarNumerosAfterPoint.pop()
        let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint.join("");
        
        setEnteredNumber(numeroFinal)
      }
    }
  
    const handleClickOperation = (value) => {
      if (type === "number") {
        if (parseInt(enteredNumber) === 0 && value === -1) return; 
        setEnteredNumber((parseInt(enteredNumber) + value))
      }
  
      if (type === "decimal") {
        if (parseInt(enteredNumber) === 0 && value === -1) return; 
        setEnteredNumber((parseFloat(enteredNumber) + value).toFixed(2))
      }
      
    }
  
    const closeModal = () => {
      setOpenModal(false)
      setNameInputNumeric(false)
      if (type === "number") {
        setEnteredNumber("0")
      }
  
      if (type === "decimal") {
        setEnteredNumber("0.00")
      }
    }
  
    const handleEnter = () => {
      setOpenModal(false)
      setNameInputNumeric(false)
      setFormNumeric({ ...formNumeric, [nameInputNumeric]: enteredNumber })
    }
  
    useEffect(() => {
      if (type === "number") {
        setEnteredNumber("0")
      }
  
      if (type === "decimal") {
        setEnteredNumber("0.00")
      }
    }, [])
  
    useEffect(() => {
      setEnteredNumber(formNumeric[nameInputNumeric])
    }, [nameInputNumeric])
  
    return (
      <Controls.ModalComponent
        handleOpen={openModal}
        handleClose={closeModal}
        maxWidth="xs"
        title={"Ingresa Número de cuenta"}
      >
        <Controls.InputComponent 
            value={enteredNumber}
            type="number"
            name="NUMERO_CUENTA"
            label="Número de cuenta"
        />

        <div className='tecladoNumerico'>
            <div className="teclado__delete tecladoNumerico__button" onClick={handleDelete}><span>{ICON.BACKSPACE}</span></div>
            
            <div className="teclado__numeros">
                { numbers && 
                numbers.map(el => 
                <div key={`number_${el.value}`} onClick={() => actionTeclas(el.id, el.value)} className="tecladoNumerico__button" >
                    {el.value}
                </div>
                )}
            </div>
    
            <div className="teclado__enter tecladoNumerico__button" onClick={handleEnter}>
                <span>ENTER </span>
                <span>{ICON.ENTER}</span>
            </div>
        </div>
      </Controls.ModalComponent>
    )
}