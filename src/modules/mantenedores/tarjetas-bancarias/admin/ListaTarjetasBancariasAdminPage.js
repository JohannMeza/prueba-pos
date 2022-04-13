import { useState } from 'react';
import { useHistory  } from 'react-router-dom'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, Button, Stack } from '@mui/material';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import AddIcon from '@mui/icons-material/Add';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

const ListaTarjetasBancariasAdminPage = ({title, columns, data}) => {
  const { push } = useHistory();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  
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
    <>
    <Title>{title}</Title>    
        <br/>
        <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">
          <Button className={"button-secondary"} variant="contained" startIcon={<FileDownloadIcon />} size="small"> DESCARGAR </Button> 
          <Button className="button-blue" variant="contained" startIcon={<AddIcon />} size="small" onClick={() => {
            localStorage.setItem('id', '')
            push(`/mantenedores/tarjetas-bancarias/tarjetas-bancarias`)}}> NUEVO </Button> 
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
              {(rowsPerPage > 0 ? data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) : data).map((row, i) => (
                <TableRow
                  key={`table-row-${i}`}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell align="center" key={`table-cell-${i}`}>{i}</TableCell>
                  <TableCell align="center" key={`table-cell-${i}-${row.CODIGO}`}>{row.CODIGO}</TableCell>
                  <TableCell align="center" key={`table-cell-${i}-${row.DESCRIPCION}`}>{row.DESCRIPCION}</TableCell>
                  <TableCell align="center" key={`table-cell-${i}-${row.FACTOR_RETENCION}`}>{row.FACTOR_RETENCION}</TableCell>
                  <TableCell align="center" key={`table-cell-${i}-${row.CUENTA_CONTABLE}`}>{row.CUENTA_CONTABLE}</TableCell>
                  <TableCell align="center" key={`table-cell-${i}-${row.ESTADO}`}>{row.ESTADO}</TableCell>
                  <TableCell align="center" key={`table-cell-${i}-opciones`}>
                    {/* {(row.fat == 6) ? null : <IconButton aria-label="edit" color="primary" > <EditIcon fontSize="inherit" onClick={() => push(`/mantenedores/querys/querys/${row.id}`)}/> </IconButton>} */} 
                    <IconButton aria-label="edit" color="primary"  onClick={() => {
                        localStorage.setItem('id', `${row.ID_TARJETA_BANCARIA}`)
                        push(`/mantenedores/tarjetas-bancarias/tarjetas-bancarias/${row.ID_TARJETA_BANCARIA}`)
                    }}> 
                      <EditIcon fontSize="inherit"/> 
                    </IconButton>
                    {/* <IconButton aria-label="delete" color="error"> <DeleteIcon fontSize="inherit" onClick={() => push(`/mantenedores/querys/querys/${row.id}`)}/> </IconButton> */}
                  </TableCell>
                </TableRow>
              ))}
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
    </>
  );
}

export default ListaTarjetasBancariasAdminPage;