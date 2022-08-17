
import React, { useEffect,useState,useContext, memo } from 'react';
import { useHistory  } from 'react-router-dom';
import { TableCell, Stack, TableRow, Box, Grid, ButtonGroup, Typography } from '@mui/material';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';
import { List_Filtros } from "../../../../constants/combosConstants";
import CardPedidoComponent from "../../../../framework/components/form/card/CardPedidoComponent";
import FooterComponent from '../admin/FooterComponent';
import { makeStyles } from '@material-ui/core/styles';
import MenuItem from '@mui/material/MenuItem';
import { TextField } from '@mui/material';

const useStyles = makeStyles({
  divFiltro: {
    width: '100%',
    height: '40px',
    border: '1px solid grey', 
    boxShadow: '0px 4px 4px 0px grey',
    paddingTop: 'calc(20px - 12px)',
    borderRadius: '5px 0px 0px 5px'
  },
  selectFiltro: {
    width: '100%',
    height: '40px',
    border: '1px solid grey', 
    boxShadow: '0px 4px 4px 0px grey'
  },

});

export const PedidosCajaDetailPage = () => {
  const classes = useStyles();
  //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
  const { setLoader } = useContext(Context);
  const [form, setForm] = useState({ID_AREA: 0, ID_ESTADO: 0, DESCRIPCION: '', ID_TIPO_ORDEN: 2, TEXTO_BUSQUEDA: ''});
  const [canalVenta, setCanalVenta] = useState([]);
  const [estados, setEstados] = useState([]);
  const [pedido, setPedidos] = useState([]);
  const [totalEstados, setTotalEstados] = useState({});
  const [ totalPedido, setTotalPedidos] = useState(0);

  const handleInputChange = ({target}) => {
    let { value, name } = target;
    let formTemporal = form;
    formTemporal = {...form, [name]: value };
    searchPedidos(formTemporal);
    setForm({...form, [name]: value });
  }

  const searchPedidos = (formulario) => {
    setLoader(true);
    console.log(formulario);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 365,
      params: {...formulario},
      fnOk: ({dataObject}) => {     
        console.log(dataObject);      
        setPedidos(dataObject.PEDIDOS);
        setTotalPedidos(dataObject.PEDIDOS ? dataObject.PEDIDOS.length : 0);
        setTotalEstados({
          ORDEN_ANULADA: dataObject.ORDEN_ANULADA,
          ORDEN_CERRADA: dataObject.ORDEN_CERRADA,
          ORDEN_DIFERIDA: dataObject.ORDEN_DIFERIDA,
          ORDEN_ENVIADA: dataObject.ORDEN_ENVIADA,
          ORDEN_INCOMPLETA: dataObject.ORDEN_INCOMPLETA,
          ORDEN_VACIA: dataObject.ORDEN_VACIA
        })
        setLoader(false);
      }
    });
  };

  const listCanalVentas = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 366,
      fnOk: ({dataList}) => { 
        const canalVenta = dataList;
        canalVenta.push({value: 20, label: 'Otros'})
        setCanalVenta(canalVenta);
        setLoader(false);
      }
    });
  };

  const listEstados = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 367,
      fnOk: ({dataList}) => { 
        const estados = dataList;
        estados.push({value: 20, label: 'Otros'})
        setEstados(estados);
        setLoader(false);
      }
    });
  };

  useEffect(() => {           
    searchPedidos(form);
    listCanalVentas();
    listEstados();
  }, []);

  return (
    <IndexLayout footerBar={<FooterComponent />}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Box style={{ width: '98%', margin: 'auto' }}>
            <Grid container spacing={1}>
              <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3} >                                
                <Box variant="contained" aria-label="outlined primary button group" sx={{ width: '100%',textAlign: 'center',display: 'flex',flexDirection: 'row',}}>
                  <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4} >
                    <div className={classes.divFiltro}><span>FILTROS</span></div>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                    <SelectComponent list={canalVenta} name="ID_AREA" className={classes.selectFiltro} onChange={handleInputChange} value={form.ID_AREA}/>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                    <SelectComponent list={estados} name="ID_ESTADO" className={classes.selectFiltro} onChange={handleInputChange} value={form.ID_ESTADO}/>
                  </Grid>
                </Box>
              </Grid>                                                                                  
              <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
                <Controls.SelectComponent className={classes.selectFiltro} list={List_Filtros.Vitrina} name="ID_TIPO_ORDEN" onChange={handleInputChange} value={form.ID_TIPO_ORDEN}/>
              </Grid>
              <Grid item xs={12} sm={6} md={5} lg={4} xl={4} xxl={4}>
                <Controls.InputSearchComponent label="Ingresa Texto de Búsqueda" className={classes.selectFiltro} name="TEXTO_BUSQUEDA" onChange={handleInputChange} value={form.TEXTO_BUSQUEDA} icon={ICON.SEARCH}/>
              </Grid>
            </Grid>
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Stack direction="row" spacing={2} alignItems="center" className="color-principal" sx={{ padding: "0 20px" }}>
            <Box>{totalPedido} pedidos ingresos</Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="css-bg-celeste">{totalEstados.ORDEN_VACIA}</Box>
              <Box>ORDEN VACÍA</Box>
            </Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="css-bg-celeste">{totalEstados.ORDEN_INCOMPLETA}</Box>
              <Box>ORDEN INCOMPLETA</Box>
            </Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="css-bg-celeste">{totalEstados.ORDEN_ENVIADA}</Box>
              <Box>ORDEN ENVIADA</Box>
            </Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="css-bg-celeste">{totalEstados.ORDEN_CERRADA}</Box>
              <Box>ORDEN CERRADA</Box>
            </Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="css-bg-celeste">{totalEstados.ORDEN_ANULADA}</Box>
              <Box>ORDEN ANULADA</Box>
            </Box>
            <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <Box sx={{ p: 1 }} className="css-bg-celeste">{totalEstados.ORDEN_DIFERIDA}</Box>
              <Box>ORDEN DIFERIDA</Box>
            </Box>
          </Stack>
        </Grid>
        <Grid item xs={12}>
          <TableListaPedidos                
            title="Ajuste Diario"
            data={pedido}
          />
        </Grid>
        {/* <Box style={{ height: '51px', width: '100%' }}></Box> */}
      </Grid>
    </IndexLayout>
  );
};

const TableListaPedidos = ({title, rowsPerPage, page, total, onChangePage, onChangeRow, filter, data}) => {
    const { push } = useHistory();
    const { setLoader } = useContext(Context);

    const dirigirPedidos = (id) => {
      push(`/pos/caja/caja-toma-pedido/${id}`);
    }

    return (
        <Box sx={{ width: '100%', overflow: "auto", height: "520px" }} className="scrollbar-box">
          {(data?.length > 0) ? data.map((row,i) => (
          <Box sx={{ padding: "5px",paddingBottom: 1}} key={i} onClick={() => dirigirPedidos(row.ID_PEDIDO)}>
            <CardPedidoComponent idx={i} row={row}/>
          </Box>                                       
          )) : (
          <TableRow>
            <TableCell p={10} colSpan={12} align="center">
              No existen resultados en la búsqueda realizada
            </TableCell>
          </TableRow>)}
        </Box>
    )
}

const SelectComponent = React.memo(({list, label, onChange, value, name, disabled, className, error = null, primaryItem, sx}) => {

  const handleChange = (ev) => {
    if(onChange){
        onChange(ev);
    }
  }

  return (
        <TextField
          sx={sx}
          className={className}
          variant="outlined"
          value={(list?.length > 0) ? ((list.filter(x => x.value == value).length > 0) ? value : 0 ) : 0}
          label={label}
          size="small"
          onChange={handleChange}
          name={name}
          select
          fullWidth
          InputProps={{
            inputProps: { 
                readOnly: disabled || false
            }
          }}
          {...(error && {error:true, helperText: error, required: true})}
        >
          <MenuItem value={0} key={primaryItem || "Seleccione"}> {primaryItem ||"Seleccione"}</MenuItem>
          
          {(list?.length > 0) && list?.map( (x,i) => (
            <MenuItem value={x.value} key={`${x.label}_${i}`}>{(x.label == '' || x.label == null) ? 'No Label' : x.label}</MenuItem>
          )) }
        </TextField>
  );
})