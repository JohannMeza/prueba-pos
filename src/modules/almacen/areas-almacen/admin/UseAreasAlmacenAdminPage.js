import { useState, useEffect } from 'react'
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';

export default function UseAreasAlmacenAdminPage () {

    const [ form, handleInputChange, reset ] = useForm({AREA_ALMACEN: '',FLG_ESTADO: null});
    const [ list, setList] = useState([])
    const [ pagination, setPagination ] = useState( { Total: 0 } ); 
    const [ page, setPage ] = useState(0);
  const [ rowsPerPage, setRowsPerPage ] = useState(10);

    const search =(endRow= 0, startRow=10) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 99,
            IsPaginated: true,
            EndRow : endRow,
            StartRow : startRow,
            OrderBy: '',
            params: {...form},
            fnOk: (resp) => {          
              setList(resp.dataList);
              setPagination({Total: resp.total })
            }
          });
    }

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
        search(newPage,rowsPerPage)
    };
  
    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
        search(page,event.target.value)
    };

    useEffect(()=> {
        search()
    }, [])

    return {
        handleChangePage,
        handleChangeRowsPerPage,
        reset,
        form,
        handleInputChange,
        list,
        pagination,
        rowsPerPage,
        search,
        page
    }
}