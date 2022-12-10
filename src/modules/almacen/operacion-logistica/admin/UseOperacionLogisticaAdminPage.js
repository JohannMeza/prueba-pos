import { useState, useEffect } from "react";
import { useForm } from "../../../../hooks/useForm";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../../EnvConstants";
import { DateUtil } from "../../../../util/DateUtil";


export default function UseOperacionLogisticaAdminPage() {
  // const { DESDE, HASTA, NRO_ORDEN } = form;
  // const [ data, setData ] = useState(
  //   {
  //     ID_OPERACION_LOGISTICA: 0, 
  //     NUMERACION: '', 
  //     SERIE: '',
  //     ID_TIPO_DOCUMENTO: '',
  //     ID_MONEDA: '',
  //     ID_TIENDA: 0, 
  //     ID_PROVEEDOR: 0,
  //     ID_AREA: 0, 
  //     ID_ESTADO: 0, 
  //     ID_TIPO_INGRESO: 0,
  //     DETRACCION: false,
  //     FLG_ESTADO: true,
  //     USERNAME: '',
  //     FECHA_EMITIDO: DateUtil.getDateFormat(),
  //     FECHA_RECEPCIONADO: DateUtil.getDateFormat(),
  //     FECHA_PROCESADO: DateUtil.getDateFormat(),
  //     // ESTADO: 'NUEVO', 
  //     USUARIO: '', 
  //     OPERACION_LOGISTICA_DETALLE: [] 
  // });
  // const [ productsTable, setProductsTable ] = useState([]);
  const [ listTipoDocumento, setListTipoDocumento ] = useState([]);
  const [ listMonedas, setListMonedas ] = useState([]);       
  const [ listProveedores, setListProveedores ] = useState([]);
  const [ listTiendas, setListTiendas ] = useState([]);
  const [ listAreas, setListAreas ] = useState([]);
  const [ areaCentral, setAreaCentral ] = useState(0);
  const [ listTipoIngreso, setListTipoIngreso ] = useState([]);
  const [ listProductos, setListProductos ] = useState([]);
  const [ listOrdenCompra, setListOrdenCompra ] = useState([]);
  const [ listOrdenCompraDetalle, setListOrdenCompraDetalle ] = useState([]);
  const [ subTotal, setSubTotal ] = useState(0);
  const [ igv, setIgv ] = useState(0);
  const [ granSubTotal, setGranSubTotal ] = useState(0);
  const [ percepcion, setPercepcion ] = useState(0);
  const [ total, setTotal ] = useState(0);
  const [ formulario, setFormulario ] = useState({DESDE: DateUtil.getFirstDate ,HASTA: DateUtil.getDateFormat(0), NRO_ORDEN: ''});
  const [ paginationOrdenCompra, setPaginationOrdenCompra ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );

  const searchOrdenCompra = (rowsPerPage, page, id_proveedor) => {
    console.log(formulario);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 176,
      IsPaginated: true,
      StartRow: rowsPerPage,
      EndRow: page,
      OrderBy: '',
      params: { ...formulario, ID_PROVEEDOR: id_proveedor },
      fnOk: (resp) => {
        console.log(resp);
        setListOrdenCompra(resp.dataObject.ORDEN_COMPRA);
        setListOrdenCompraDetalle(resp.dataObject.ORDEN_COMPRA_DETALLE);
      }
    });
  }

  const prices = (dataList) => {
    // setSubTotal(0);
    // setIgv(0);
    // setGranSubTotal(0);
    // dataList.map( t => {
    //   setSubTotal( subTotal => (subTotal + t.TOTAL));
    //   setIgv( igv => (igv + t.TOTAL * 0.18));
    //   setGranSubTotal( granSubTotal => (granSubTotal + t.TOTAL * 1.18));
    // })
  }
  
  const loadList = (queryId, setList, ids, tableProduct = false) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: queryId,
      params: {
        ...(ids && {
          ID_OPERACION_LOGISTICA: Number(ids),
        })
      },
      fnOk: (resp) => {
        if (ids) {
          if(tableProduct){
            setList(resp.dataList == null ? [] : resp.dataList);
            prices(resp.dataList == null ? [] : resp.dataList)
          }else {
            setList({...resp.dataList[0]});
          }
        } else {
          setList(resp.dataList);
        }
      },
    });
  };

  const loadListTipoDocumento = () => {
    // loadList(168, setListTipoDocumento);
    loadList(264, setListTipoDocumento);
  };

  const loadListMoneda = () => {
    loadList(169, setListMonedas);
  };

  const loadListProveedor = () => {
    loadList(167, setListProveedores);
  };

  const loadListTienda = () => {
    loadList(22, setListTiendas);
  };
  

  const loadListTipoIngreso = () => {
    loadList(185, setListTipoIngreso);
  };

  const loadAreasByTienda = (ID_TIENDA) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 166,
      params: {ID_TIENDA},
      fnOk: (resp) => {
        const almacenCentral = resp.dataList.find(area => area?.label == "Almacén Central")
        setListAreas(resp.dataList);
        setAreaCentral(almacenCentral.value)
      }
    });
  }

  const loadProductosByTienda = (ID_TIENDA, ID_AREA) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      // queryId: 163,
      queryId: 251,
      params: {ID_TIENDA, ID_AREA},
      fnOk: (resp) => {
        setListProductos(resp.dataList);
      }
    });
  }

  useEffect(() => {
    loadListTipoDocumento();
    loadListMoneda();
    loadListProveedor();
    loadListTienda();
    loadListTipoIngreso();
  }, []);

  return {
    loadList,
    listTipoDocumento,
    listMonedas,
    listProveedores,
    listTiendas,
    listAreas,
    listProductos,
    loadAreasByTienda,
    loadProductosByTienda,
    subTotal,
    setSubTotal,
    igv,
    setIgv,
    granSubTotal,
    setGranSubTotal,
    percepcion,
    setPercepcion,
    total,
    setTotal,
    searchOrdenCompra,
    listOrdenCompra,
    listOrdenCompraDetalle,
    formulario,
    setFormulario,
    paginationOrdenCompra,
    listTipoIngreso,
    areaCentral
  };
}
