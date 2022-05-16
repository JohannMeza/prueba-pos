import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory } from 'react-router-dom';
import { Box, Paper, Table, TableBody, TableCell, TableContainer,TableHead, TableRow, TablePagination } from "@mui/material";
import { Context } from '../../../../framework/layout/ContainerLayout';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';

export const ProductoTable = memo(({cargarData, params}) => {
  //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
  const { setLoader } = useContext(Context);
  const { push } = useHistory();
  const { ID_FAMILIA, ID_SUB_FAMILIA } = params;
  const [ list, setList ] = useState([]);
  const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );

  const searchProductosBySubFamilia = (rowsPerPage, page) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
        queryId: 96,
        IsPaginated: true,
        StartRow: rowsPerPage,
        EndRow: page,
        OrderBy: '',
        params: {ID_FAMILIA, ID_SUB_FAMILIA},
        fnOk: (resp) => {
            setList(resp.dataList);
            setPagination({total: resp.total, page, rowsPerPage})
            setLoader(false);
        }
    });
  }
  

  useEffect(() => {
    searchProductosBySubFamilia(pagination.rowsPerPage, pagination.page);
  }, [])

  const onChangePage = (ev, page) => {
    searchProductosBySubFamilia(pagination.rowsPerPage, page);
  }

  const onChangeRow = (ev) => {
    searchProductosBySubFamilia(ev?.target?.value, 0);
  }

  const newProducto = () => {
    push(`/almacen/productos/productos/new`);
    localStorage.setItem('param', JSON.stringify(params));
  }

  return (
      <TablePro
        data = {list} 
        total = {pagination.total} 
        rowsPerPage = {pagination.rowsPerPage} 
        page = {pagination.page}
        onChangePage = {onChangePage}
        onChangeRow = {onChangeRow}
        params = {params}
      />
  );
})

const TablePro = ({title, data, rowsPerPage, page, total, onChangePage, onChangeRow, params}) => {
    const { push } = useHistory();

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

    const newProducto = () => {
      push(`/almacen/productos/productos/new`);
      localStorage.setItem('param', JSON.stringify(params));
    }

    const updateProducto = (id) => {
      push(`/almacen/productos/productos/${id}`);
      localStorage.removeItem('param');
      localStorage.setItem('param', JSON.stringify(params));
    }

    const headTable = [  
        { name: 'ARTÍCULOS'},
        { name: 'CÓDIGO'},
    ];
    
    return (
      <Box sx={{ width: '100%' }}>   
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} size="small">
              <TableHead className={"header-table"}>
                <TableRow>
                    {
                        headTable?.map( head => ( <TableCell align="center" key={head.name}>{head.name}</TableCell> ))
                    }
                    <TableCell align="center"> <Controls.ButtonComponent title="Nuevo" className="button-blue" icon={ICON.ADD} onClick={() => newProducto()}/> </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
              {(data?.length > 0) ? data.map((row,i) => (
                <TableRow key={row.ID_PRODUCTO} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} >          
                  <TableCell align="center">{row.NOMBRE_PRODUCTO}</TableCell>                  
                  <TableCell align="center">{row.CODIGO_PRODUCTO}</TableCell>    
                  <TableCell align="center"> <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={() => updateProducto(row.ID_PRODUCTO)}/> </TableCell>
                </TableRow>
              )) : <></>}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination  
                    component="div"        
                    count={total || 1}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
            />
      </Box>
    );
}