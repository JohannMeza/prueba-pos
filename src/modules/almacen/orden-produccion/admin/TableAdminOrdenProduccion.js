import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom'
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination} from '@mui/material';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import Box from '@mui/material/Box';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import AddIcon from '@mui/icons-material/Add';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import PrintIcon from '@mui/icons-material/Print';

const TableAdminOrdenProduccion = ({title, columns,params}) => {
  const { push } = useHistory();
  const [ list, setList ] = useState([]);
  const [ page, setPage ] = useState(0);
  const [ rowsPerPage, setRowsPerPage ] = useState(10);
  const [ pagination, setPagination ] = useState( { Total: 0 } ); 
  // Avoid a layout jump when reaching the last page with empty rows.
  // const emptyRows = page > 0 ? Math.max(0, (1 + page) * rowsPerPage - data.length) : 0;

  const searchPurchaseOrder = (EndRow, StartRow) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 97,
      IsPaginated: true,
      EndRow,
      StartRow,
      OrderBy: '',
      params: {...params},
      fnOk: (resp) => {                  
        setList(resp.dataList);
        setPagination({Total: resp.total})
      }
    });
  }

  useEffect(() => {
    searchPurchaseOrder(page, rowsPerPage);
  }, [])

  const handleChangePage = (event, newPage) => {
      setPage(newPage);
      searchPurchaseOrder(newPage, rowsPerPage);
  };

  const handleChangeRowsPerPage = (event) => {
      setRowsPerPage(parseInt(event.target.value, 10));
      setPage(0);
      searchPurchaseOrder(page, event.target.value);
  };

  
  return (
    <Box sx={{ width: '100%' }}>  
        <Title>{title}</Title>
        <br/>      
        <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">
          <Button className={"button-secondary"} variant="contained" startIcon={<FileDownloadIcon />} size="small" onClick={() => alert("Trabajando...")}> DESCARGAR </Button>
          <Button className={"button-secondary"} variant="contained" startIcon={<PrintIcon />} size="small" onClick={() => alert("Trabajando...")}> REPORTE </Button>
          <Button className="button-blue" variant="contained" startIcon={<AddIcon />} size="small" onClick={() => {
            localStorage.setItem('id', '')
            push(`/almacen/orden-produccion/orden-produccion`)}}> NUEVO </Button> 
        </Stack>
        <br/>     
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
            <TableHead className={"header-table"}>
              <TableRow>
                  {
                      columns?.map( head => (
                        <TableCell align="center" key={head.name}>{head.name}</TableCell>
                      ))
                  }
              </TableRow>
            </TableHead>
            <TableBody>
            {(list?.length > 0) ? list.map((row,i) => (
              <TableRow
              key={row.ID_ORDEN_REQUERIMIENTO}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell align="center" key={row.CORRELATIVO}>{row.CORRELATIVO}</TableCell>                  
                <TableCell align="center" key={row.DESCRIPCION}>{row.DESCRIPCION}</TableCell>
                <TableCell align="center" key={row.FECHA_CREACION}>{row.FECHA_CREACION}</TableCell>                 
                <TableCell align="center" key={row.AREA}>{row.AREA}</TableCell>
                <TableCell align="center" key={row.FAMILIA}>{row.FAMILIA}</TableCell>
                <TableCell align="center" key={row.FECHA_MODIFICACION}>{row.FECHA_MODIFICACION}</TableCell>         
                <TableCell align="center" key={row.ESTADO}>{row.ESTADO}</TableCell>
                <TableCell align="center" key={i}>                    
                  <IconButton aria-label="edit" color="primary"  onClick={() => {
                      localStorage.setItem('id', `${row.ID_ORDEN_REQUERIMIENTO}`)
                      push(`/almacen/orden-produccion/orden-produccion/${row.ID_ORDEN_REQUERIMIENTO}`)
                  }}>
                    <EditIcon fontSize="inherit"/>
                  </IconButton>
                </TableCell>
              </TableRow>
            )) : <></>}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination          
                component="div"
                count={pagination.Total || 1}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
        />
    </Box>
  );
}

export default TableAdminOrdenProduccion;