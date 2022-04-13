import { useState } from 'react';
import Swal from 'sweetalert2';
import { useHistory  } from 'react-router-dom'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, Stack, Button } from '@mui/material';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { MessageUtil } from '../../../../util/MessageUtil';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import AddIcon from '@mui/icons-material/Add';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

export const TableAdminTiendas = ({title, columns, data}) => {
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

  const deleteTienda = (id) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 13,
      params: {ID_TIENDA: id},
      fnOk: (resp) => {
          let message = resp?.message;
          MessageUtil('success','En Hora Buena', message);
          push('/mantenedores/tiendas/tiendas-admin');
      }
  });
  }
  
  return (
    <>
    <Title>{title}</Title>        
        <br/>
        <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">
          <Button className={"button-secondary"} variant="contained" startIcon={<FileDownloadIcon />} size="small"> DESCARGAR </Button> 
          <Button className="button-blue" variant="contained" startIcon={<AddIcon />} size="small" onClick={() => {
            localStorage.setItem('id', '')
            push(`/mantenedores/tiendas/tiendas`)}}> NUEVO </Button> 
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
                  key={row.id}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell align="center" key={row.ID_TIENDA}>{row.ID_TIENDA}</TableCell>
                  <TableCell align="center" key={row.DESCRIPCION_DETALLADA}>{row.DESCRIPCION_DETALLADA}</TableCell>
                  <TableCell align="center" key={row.DESCRIPCION_RESUMIDA}>{row.DESCRIPCION_RESUMIDA}</TableCell>
                  <TableCell align="center" key={row.ESTADO}>{row.ESTADO}</TableCell>
                  <TableCell align="center" key={i}>
                    {/* {(row.fat == 6) ? null : <IconButton aria-label="edit" color="primary" > <EditIcon fontSize="inherit" onClick={() => push(`/mantenedores/tiendas/tiendas/${row.id}`)}/> </IconButton>} */} 
                    <IconButton aria-label="edit" color="primary"  onClick={() => {
                        localStorage.setItem('id', `${row.ID_TIENDA}`)
                        push(`/mantenedores/tiendas/tiendas/${row.ID_TIENDA}`)
                    }}> 
                      <EditIcon fontSize="inherit"/> 
                    </IconButton>
                    <IconButton aria-label="delete" color="error"> <DeleteIcon fontSize="inherit" onClick={async() => {
                      await Swal.fire({
                        title: 'Alerta!',
                        text: 'Desea Eliminar la Tienda?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#3085d6',
                        cancelButtonColor: '#d33',
                        cancelButtonText: 'No',
                        confirmButtonText: 'Sí'
                      }).then((result) => {
                        if (result.isConfirmed) {
                          deleteTienda(row.ID_TIENDA)
                        }
                      })

                    }}/> </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {emptyRows > 0 && (
            <TableRow style={{ height: 53 * emptyRows }}>
              <TableCell colSpan={6}>No hay datos</TableCell>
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
    </>
  );
}
