import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { Button, Paper, Table, TableBody, TableCell, TableContainer,TableHead, TableRow, TablePagination } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';

export const ProductoTable = ({cargarData, params}) => {
  const { push } = useHistory();
  const { ID_FAMILIA, ID_SUB_FAMILIA } = params;
  const [ list, setList ] = useState([]);
  const [ page, setPage ] = useState(0);
  const [ rowsPerPage, setRowsPerPage ] = useState(10);
  const [ pagination, setPagination ] = useState( { Total: 0 } );

  const searchProductosBySubFamilia = (EndRow, StartRow) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 96,
      IsPaginated: true,
      EndRow,
      StartRow,
      OrderBy: '',
      params: {ID_FAMILIA, ID_SUB_FAMILIA},
      fnOk: (resp) => {
          setList(resp.dataList);
          setPagination({Total: resp.total})
      }
    });
  }

  useEffect(() => {
    searchProductosBySubFamilia(page, rowsPerPage);
  }, [])

  const handleChangePage = (event, newPage) => {
      setPage(newPage);
      searchProductosBySubFamilia(newPage, rowsPerPage);
  };

  const handleChangeRowsPerPage = (event) => {
      setRowsPerPage(parseInt(event.target.value, 10));
      setPage(0);
      searchProductosBySubFamilia(page, event.target.value);
  };


  return (
    <>
    <TableContainer component={Paper}>
      <Table aria-label="collapsible table" size="small">
        <TableHead className={"header-table"}>
          <TableRow className={"header-table"}>
            <TableCell align="center">ARTÍCULOS</TableCell>
            <TableCell align="center"></TableCell>
            <TableCell align="center">CÓDIGO</TableCell>
            <TableCell align="center">
              <Button className="button-blue" variant="contained" startIcon={<AddIcon />} size="small" onClick={() => {
                push(`/almacen/productos/productos/new`)
                localStorage.setItem('param', JSON.stringify(params));
              }}> NUEVO </Button>            
             </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {(list?.length > 0) ? list.map((row) => (
            <RowProducto key={row.KEY} row={row} cargarData={cargarData} params={params}/>
          )) : <></>}
        </TableBody>
      </Table>
    </TableContainer>
    <TablePagination
                // rowsPerPageOptions={[5, 10, 25, { label: 'Todos', value: -1 }]}
                component="div"
                count={pagination.Total || 1}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
    
    </>
  );
}

const RowProducto = (props) => {
    const { push } = useHistory();
    const { row, cargarData, params } = props;

    return (
      <React.Fragment>
        <TableRow sx={{ "& > *": { borderBottom: "unset" } }} className={"body-table"} key={row.ID_PRODUCTO}>
          <TableCell align="center" className={"body-table"}>{row.NOMBRE_PRODUCTO}</TableCell>
          <TableCell align="center" className={"body-table"}></TableCell>
          <TableCell align="center" className={"body-table"}>{row.CODIGO_PRODUCTO}</TableCell>
          <TableCell align="center" className={"body-table"}>
            <IconButton aria-label="editar" size="small"onClick={() => {
                  push(`/almacen/productos/productos/${row.ID_PRODUCTO}`);
                  localStorage.removeItem('param');
                  localStorage.setItem('param', JSON.stringify(params));
                }
              }>
              <EditIcon style={{color: '#070942'}} />
            </IconButton>
          </TableCell>
        </TableRow>
      </React.Fragment>
    );
  }