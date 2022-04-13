import { useState } from 'react';
import { useHistory  } from 'react-router-dom'
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableFooter, TableRow, TablePagination,Divider} from '@mui/material';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Box from '@mui/material/Box';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { deepOrange, deepPurple } from '@mui/material/colors';
import AddIcon from '@mui/icons-material/Add';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

const TableAdminEmpresas = ({title, columns, data}) => {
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
            push(`/mantenedores/empresas/empresas`)}}> NUEVO </Button> 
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
                  key={row.ID_EMPRESA}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell align="center" key={row.ID_EMPRESA}>{row.ID_EMPRESA}</TableCell>                  
                  <TableCell align="center" key={row.NOMBRE_GRUPO_EMPRESARIAL}>{row.NOMBRE_GRUPO_EMPRESARIAL}</TableCell>
                  <TableCell align="center" key={row.RUC}>{row.RUC}</TableCell>
                  <TableCell align="center" key={row.LOGO} justifyContent="center" alignItems="center">
                  <Avatar justifyContent="center" alignItems="center" sx={{ bgcolor: deepOrange[500] }}>{row.LOGO_PREDETERMINADO}</Avatar>
                  </TableCell>
                  <TableCell align="center" key={row.RAZON_SOCIAL}>{row.RAZON_SOCIAL}</TableCell>
                  <TableCell align="center" key={row.NOMBRE_COMERCIAL}>{row.NOMBRE_COMERCIAL}</TableCell>
                  <TableCell align="center" key={row.ESTADO}>{row.ESTADO}</TableCell>
                  <TableCell align="center" key={i}>                    
                    <IconButton aria-label="edit" color="primary"  onClick={() => {
                        localStorage.setItem('id', `${row.ID_EMPRESA}`)
                        push(`/mantenedores/empresas/empresas/${row.ID_EMPRESA}`)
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

export default TableAdminEmpresas;