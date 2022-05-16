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

const TableAdminTransferenciaAreas = ({title, columns, data, startRow, endRow, total, onChangePage, onChangeRow, filter}) => {
  const { push } = useHistory();
  const [page, setPage] = useState(endRow);
  const [rowsPerPage, setRowsPerPage] = useState(startRow);
  const [list, setList] = useState([]);
  const urlBaseOpcion = '/almacen/transferencia-areas/transferencia-areas';

  const handleChangePage = (event, newPage) => {
      setPage(newPage);
      if(onChangePage){
        onChangePage(event, newPage);
      }
  };

  const handleChangeRowsPerPage = (event) => {
      setRowsPerPage(parseInt(event.target.value, 10));
      setPage(0);
      if(onChangeRow){
        onChangeRow(event);
      }
  };
 
  const searchReportTransferenciaAreas = () => {       
      LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_URL_REPORT_BASE(),
          queryId: 224,
          params: {...filter},
          fnOk: (resp) => {
              const link = document.createElement('a');
              link.href = resp?.mime + resp?.base64;
              link.download = resp?.fileName;
              document.body.appendChild(link);
              link.click();
              link.parentNode.removeChild(link);
          }
      });
  };

  return (
    <Box sx={{ width: '100%' }}>  
        <Title>{title}</Title>
        <br/>      
        <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">        
          <Button className={"button-secondary"} variant="contained" startIcon={<FileDownloadIcon />} size="small" onClick={searchReportTransferenciaAreas}> DESCARGAR </Button>           
          <Button className="button-blue" variant="contained" startIcon={<AddIcon />} size="small" onClick={() => {
            localStorage.setItem('id', '')
            push(urlBaseOpcion)}}> NUEVO </Button>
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
            {(data?.length > 0) ? data.map((row,i) => (
              <TableRow
              key={row.ID_ORDEN_TRANSFERENCIA}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell align="center">{row.CORRELATIVO}</TableCell>   
                <TableCell align="center">{row.AREA_ORIGEN}</TableCell>               
                <TableCell align="center">{row.FECHA_PROCESADO}</TableCell>                           
                <TableCell align="center">{row.AREA_DESTINO}</TableCell>                  
                <TableCell align="center" key={row.ESTADO}>{row.ESTADO}</TableCell>
                <TableCell align="center" key={i}>                    
                  <IconButton aria-label="edit" color="primary"  onClick={() => {
                      localStorage.setItem('id', `${row.ID_ORDEN_TRANSFERENCIA}`)
                      push(urlBaseOpcion + `/${row.ID_ORDEN_TRANSFERENCIA}`)
                  }}>
                    <EditIcon className='css-font-blue'/>
                  </IconButton>
                </TableCell>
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

export default TableAdminTransferenciaAreas;