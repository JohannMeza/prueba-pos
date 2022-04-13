import { useState } from 'react';
import { useHistory  } from 'react-router-dom'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableFooter, TableRow, TablePagination,Divider} from '@mui/material';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Box from '@mui/material/Box';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import TablePaginationActions from '@mui/material/TablePagination/TablePaginationActions';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { deepOrange, deepPurple } from '@mui/material/colors';

const TableAdminGuiaRemision = ({title, columns, data}) => {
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
        <Divider />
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
                  key={row.ID_CLIENTE}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell align="center" key={row.ID_CLIENTE}>{row.ID_CLIENTE}</TableCell>                  
                  <TableCell align="center" key={row.CODIGO}>{row.CODIGO}</TableCell>
                  <TableCell align="center" key={row.TIPO_CLIENTE}>{row.TIPO_CLIENTE}</TableCell>                 
                  <TableCell align="center" key={row.RAZON_COMERCIAL}>{row.RAZON_COMERCIAL}</TableCell>
                  <TableCell align="center" key={row.TELEFONO}>{row.TELEFONO}</TableCell>
                  <TableCell align="center" key={row.DIRECCION}>{row.DIRECCION}</TableCell>
                  <TableCell align="center" key={row.LINEA_CREDITO_CUENTA_CORRIENTE}>{row.LINEA_CREDITO_CUENTA_CORRIENTE}</TableCell>       
                  <TableCell align="center" key={row.ESTADO}>{row.ESTADO}</TableCell>
                  <TableCell align="center" key={i}>                    
                    <IconButton aria-label="edit" color="primary"  onClick={() => {
                        localStorage.setItem('id', `${row.ID_CLIENTE}`)
                        push(`/mantenedores/cliente/cliente/${row.ID_CLIENTE}`)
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

export default TableAdminGuiaRemision;