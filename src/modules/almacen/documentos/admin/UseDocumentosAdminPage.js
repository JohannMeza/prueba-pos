import { useState, useEffect } from "react";
import { useForm } from "../../../../hooks/useForm";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../../EnvConstants";
import { DateUtil } from "../../../../util/DateUtil";


export default function UseDocumentosAdminPage() {
  const [listTipoDocumento, setListTipoDocumento] = useState([]);
  const [listMonedas, setListMonedas] = useState([]);
  const [listProveedores, setListProveedores] = useState([]);
  const [listTiendas, setListTiendas] = useState([]);
  const [listTipoIngreso, setListTipoIngreso] = useState([]);
  const [ListIngresoMercaderiaCanje, setListIngresadoMercaderiaCanje] = useState([]);

  const searchIngresoMercaderia = (rowsPerPage, page, ID_PROVEEDOR, ID_TIENDA, ID_MONEDA) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 263,
      IsPaginated: true,
      StartRow: rowsPerPage,
      EndRow: page,
      OrderBy: '',
      params: { ID_PROVEEDOR, ID_TIENDA, ID_MONEDA },
      fnOk: (resp) => {
        console.log(resp);
        setListIngresadoMercaderiaCanje(resp.dataList)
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
          if (tableProduct) {
            setList(resp.dataList == null ? [] : resp.dataList);
            prices(resp.dataList == null ? [] : resp.dataList)
          } else {
            setList({ ...resp.dataList[0] });
          }
        } else {
          setList(resp.dataList);
        }
      },
    });
  };

  const loadListTipoDocumento = () => {
    loadList(168, setListTipoDocumento);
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
    listTipoIngreso,
    searchIngresoMercaderia,
    ListIngresoMercaderiaCanje,
  };
}
