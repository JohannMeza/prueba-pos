import { useState } from 'react';
import { useHistory  } from 'react-router-dom'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableFooter, TableRow, TablePagination,Button, Stack} from '@mui/material';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import Box from '@mui/material/Box';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import AddIcon from '@mui/icons-material/Add';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

const TableAdminTipoDocumento = ({title, columns, data}) => {
  const { push } = useHistory();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  data = data || [];
  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows = page > 0 ? Math.max(0, (1 + page) * rowsPerPage - data.length) : 0;

  const handleChangePage = (event, newPage) => {
      setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
      setRowsPerPage(parseInt(event.target.value, 10));
      setPage(0);
  };
  
  return (
    <Box sx={{ width: '100%' }}>  
        <Title>{title}</Title>
        <br/>
        <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">
          <Button className={"button-secondary"} variant="contained" startIcon={<FileDownloadIcon />} size="small"> DESCARGAR </Button> 
          <Button className="button-blue" variant="contained" startIcon={<AddIcon />} size="small" onClick={() => {
            localStorage.setItem('id', '')
            push(`/mantenedores/tipo-documento/tipo-documento`)}}> NUEVO </Button> 
        </Stack>
        <br/>  
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
            <TableHead>
              <TableRow>
                  {
                      columns?.map( head => (
                        <TableCell align="center" key={head.name}>{head.name}</TableCell>
                      ))
                  }
              </TableRow>
            </TableHead>
            <TableBody>
              {(rowsPerPage > 0
            ? data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            : data).map((row, i) => (
                <TableRow
                  key={row.ID_TIPO_DOCUMENTO}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell align="center" key={row.CODIGO}>{row.CODIGO}</TableCell>                  
                  <TableCell align="center" key={row.DESCRIPCION}>{row.DESCRIPCION}</TableCell>
                  <TableCell align="center" key={row.PREFIJO}>{row.PREFIJO}</TableCell>                 
                  <TableCell align="center" key={row.DESTINO_CLIENTE}>{row.DESTINO_CLIENTE}</TableCell>
                  <TableCell align="center" key={row.CODIGO_DOCUMENTO}>{row.CODIGO_DOCUMENTO}</TableCell>  
                  <TableCell align="center" key={row.ESTADO}>{row.ESTADO}</TableCell>
                  <TableCell align="center" key={i}>                    
                    <IconButton aria-label="edit" color="primary"  onClick={() => {
                        localStorage.setItem('id', `${row.ID_TIPO_DOCUMENTO}`)
                        push(`/mantenedores/tipo-documento/tipo-documento/${row.ID_TIPO_DOCUMENTO}`)
                    }}>
                      <EditIcon fontSize="inherit"/>
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {emptyRows > 0 && (
            <TableRow style={{ height: 53 * emptyRows }}>
              <TableCell colSpan={6} />
            </TableRow>
          )}
            </TableBody>
          </Table>
        <TablePagination
                rowsPerPageOptions={[5, 10, 25, { label: 'Todos', value: -1 }]}
                component="div"
                count={data.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
        </TableContainer>
    </Box>
  );
}

export default TableAdminTipoDocumento;