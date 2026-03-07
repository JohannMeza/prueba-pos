import React, { useEffect, useState, memo } from 'react'
import clsx from "clsx";
import {
  Button,
  Grid,
  Table,
  DialogContent,
  DialogActions,
  TableCell,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  Stack, 
  TablePagination,
  Paper, 
  Box,
  Typography
} from "@mui/material";
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { makeStyles } from "@material-ui/core/styles";
import { BootstrapDialog } from "../../../../framework/components/form/modal/ModalComponent";
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { MessageUtil } from '../../../../util/MessageUtil';

const useStyles = makeStyles({
  input: {
    
  },
  activate: {
    backgroundColor: "#d6d8f9",
  },
  headerCheck: {
    width: '30px'
  },
  headerCodigo: {
    width: '150px'
  }
});

const BotoneraCategoriesDetailPage = ({ 
  handleOpen, 
  handleClose, 
  categories, 
  setCategories, 
  countSelectedCategories,
  setCountSelectedCategories
}) => {
  const [ listCategories, setListCategories ] = useState([]);
  const [ listCategoriesTable, setListCategoriesTable ] = useState([]);
  const [ categoriesTemporaryAll, setCategoriesTemporaryAll ] = useState(categories);
  const [ categoriesTemporary, setCategoriesTemporary ] = useState(categories);
  const [ categorieSelected, setCategorieSelected ] = useState(0);
  const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );

  const loadListCategorie = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 323,
      fnOk: (resp) => {
        setListCategories(resp.dataList);
      }
    });  
  }

  const loadListTableCategories = (rowsPerPage, page, ID_CATEGORIA) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 327,
      IsPaginated: true,
      StartRow: rowsPerPage,
      EndRow: page,
      OrderBy: '',
      params: { ID_CATEGORIA },
      fnOk: (resp) => {
        let categoriesFetch = resp.dataList;
        const idCategories = Array.from(categoriesTemporaryAll, (el) => el.ID_CATEGORIA);
        const newCategoriesTemporary = []
        const new_list = categoriesFetch.map(categorie => {
          if(idCategories.includes(categorie.ID_CATEGORIA)){
            newCategoriesTemporary.push({ ...categorie, CHECK_ORDEN: true })
            return { ...categorie, CHECK_ORDEN: true }
          }
          else 
            return { ...categorie }
        });

        setListCategoriesTable(new_list);
        setCategoriesTemporary(newCategoriesTemporary);
        setPagination({total: resp.total, page, rowsPerPage});
      }
    });
  }

  const onChangePage = (ev, page) => {
    loadListTableCategories(pagination.rowsPerPage, page, 0);
  }

  const onChangeRow = (ev) => {
    loadListTableCategories(ev?.target?.value, 0, 0);
  }

  const confirmCategories = () => {
    const idCategories = [];
    const newCategorieSelected = [];
    categories.forEach(categories => idCategories.push(categories.ID_CATEGORIA));
    
    categoriesTemporary.forEach(categorie => {
      if (!idCategories.includes(categorie.ID_CATEGORIA) && categorie.CHECK_ORDEN){
        newCategorieSelected.push({ ...categorie, CHECK_ORDEN: categorie.CHECK_ORDEN, BOTON: 0 })
      }
    });

    /* Juntamos las categorias existentes con las nuevas ingresadas */
    const newCategorieTable = categoriesTemporaryAll;   

    setCountSelectedCategories(newCategorieTable?.length);
    setCategories(newCategorieTable);
    handleClose();
  }

  useEffect(() => {
    loadListCategorie();
    loadListTableCategories(pagination.rowsPerPage, pagination.page, 0);
  }, [])

  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={handleOpen}
        fullWidth={true}
        maxWidth={"lg"}
      >
        <DialogContent dividers>
          <Grid item xs={12}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', marginTop: "30px" }} >
              <React.Fragment>                                      
                <Box >
                  <Controls.Title>Filtros de Búsqueda</Controls.Title>                                                 
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                      <Controls.InputComponent label="Tipo de producto" name="ID_TIPO_PRODUCTO" value='Ventas' disabled={true} />
                    </Grid>  
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                      <Controls.SearchComponent
                        label="Ingrese Categoría"
                        list={listCategories || []}
                        value={categorieSelected}
                        onChange={(e, newva) => {
                          setCategorieSelected(e.target.value)
                        }}
                      />
                    </Grid>  
                  </Grid>
                </Box>
                <br/>  
                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                  <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.CANCEL} onClick={() => setCategorieSelected(0)} />
                  <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => loadListTableCategories(pagination.rowsPerPage, pagination.page, categorieSelected)} />
                </Stack>
              </React.Fragment>
            </Paper>
          </Grid>
          <TableCategories
            list={listCategoriesTable}
            setList={setListCategoriesTable}
            total={pagination.total} 
            rowsPerPage={pagination.rowsPerPage} 
            page={pagination.page}
            onChangePage={onChangePage}
            onChangeRow={onChangeRow}
            categories={categories}
            setCategories={setCategories}
            countSelectedCategories={countSelectedCategories}
            setCountSelectedCategories={setCountSelectedCategories}
            categoriesTemporary={categoriesTemporary}
            setCategoriesTemporary={setCategoriesTemporary}
            categoriesTemporaryAll={categoriesTemporaryAll}
            setCategoriesTemporaryAll={setCategoriesTemporaryAll}
          />
          <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" style={{ margin: 'auto', marginTop: '15px', marginBottom: '40px', width: '97%'}} >
            <span style={{ fontWeight: '500', fontSize: '20px' }}>{`(${countSelectedCategories === 0 ? '000' : '0' + countSelectedCategories})`}</span>
            <Typography variant='body2' sx={{ fontSize: '16px' }}>Categorías ingresadas de</Typography> 
            <span style={{ fontWeight: '500', fontSize: '20px' }}>(09)</span>
          </Stack>
          <Stack
            p={1}
            spacing={2}
            width="100%"
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent title="VOLVER" className={"button-secondary"} icon={ICON.BACK} onClick={() => {
              setCountSelectedCategories(categories.length);
              handleClose();
              }} 
            />
            <Controls.ButtonComponent title="SELECCIONAR" className={"button-principal"} icon={ICON.CHECK} onClick={confirmCategories} />
          </Stack>
        </DialogContent>
      </BootstrapDialog>
    </>
  )
}

const TableCategories = ({ 
  list, 
  setList, 
  rowsPerPage, 
  page, 
  total, 
  onChangePage, 
  onChangeRow, 
  categories, 
  setCategories, 
  countSelectedCategories, 
  setCountSelectedCategories, 
  categoriesTemporary,
  setCategoriesTemporary,
  categoriesTemporaryAll, 
  setCategoriesTemporaryAll
}) => {
  const [ checkAll, setCheckAll ] = useState(false);
  const classes = useStyles();

  const listSelectCategories = (checked, list) => {
    if (checked) { 
      const list_filter_check = list.filter(categorie => categorie.CHECK_ORDEN);
      const list_id = Array.from(categoriesTemporaryAll, el => el.ID_CATEGORIA);
      const list_temporary_all = [...categoriesTemporaryAll, ...list_filter_check.filter(categorie => !list_id.includes(categorie.ID_CATEGORIA))]
      return list_temporary_all
    } else {
      const list_filter_uncheck = list.filter(categorie => !categorie.CHECK_ORDEN);
      const list_prueba_id = Array.from(list_filter_uncheck, el => el.ID_CATEGORIA);
      const list_prueba = categoriesTemporaryAll.filter(categorie => !list_prueba_id.includes(categorie.ID_CATEGORIA))
      return list_prueba;
    }
  }

  const handleInputTableChange = (e, index, row) => {
    const { checked } = e?.target;
    const new_list = list.map(categorie => {
      if (categorie.ID_CATEGORIA === row.ID_CATEGORIA) 
        return { ...categorie, CHECK_ORDEN: checked }
      else 
        return { ...categorie }
    });

    let idCAtegoria = new_list[index]['ID_CATEGORIA'];

    if (checked) {
      if (countSelectedCategories === 9) return MessageUtil("warning","Alerta", "No es posible agregar mas categorias!");
      const list_categories = listSelectCategories(checked, new_list);

      setCategoriesTemporary(list_categories)
      setCategoriesTemporaryAll(list_categories)
      setCountSelectedCategories(list_categories.length);
    }
    else {
      const categoriesSelected = categoriesTemporary.filter(categorie => categorie.ID_CATEGORIA != idCAtegoria);
      setCategoriesTemporary(categoriesSelected);
      setCountSelectedCategories(categoriesSelected.length);
      setCategoriesTemporaryAll(categoriesSelected)
    }
    setList(new_list);
  };
  
  const handleChangeCheckAll = (e) => {
    const { checked } = e?.target;
    const new_list = list.map( categorie => ({ ...categorie, CHECK_ORDEN: checked }));
    const list_categories = listSelectCategories(checked, new_list);

    setCheckAll(checked);
    setList(new_list);
    
    setCategoriesTemporaryAll(list_categories)
    setCountSelectedCategories(list_categories.length);
  }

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

  const HeaderTableCategories = [
    { name: 'CÓDIGO'},
    { name: 'CATEGORÍA'}
  ]
  
  return (
      <Box style={{ width: '97%', margin: 'auto', marginTop: '20px' }} >
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 600 }} size="small" aria-label="a dense table">
                <TableHead className={"header-table"}>
                  <TableRow>
                    <TableCell align="left" className={classes.headerCheck} ><Controls.CheckComponent checked={checkAll || false} name="checkAll" onChange={handleChangeCheckAll}/> </TableCell>
                    {
                      HeaderTableCategories?.map( head => ( <TableCell align="left" key={head.name}>{head.name}</TableCell> ))
                    }
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(list?.length > 0) ? list.map((row,i) => (
                    <TableRow key={row?.ID_CATEGORIA} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} 
                      className={clsx(classes.input, {
                        [classes.activate]: (row?.CHECK_ORDEN)
                      })}
                    >
                      <TableCell align="left"><Controls.CheckComponent checked={row?.CHECK_ORDEN || false} name="CHECK_ORDEN" onChange={(e) => handleInputTableChange(e, i, row)}/> </TableCell>             
                      <TableCell align="left" className={classes.headerCodigo} >{row?.CODIGO}</TableCell>                  
                      <TableCell align="left">{row?.DESCRIPCION_CORTA}</TableCell>                           
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell
                        p={10}
                        colSpan={HeaderTableCategories.length}
                        align="center"
                      >
                        No hay datos
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination  
              component="div"        
              count={total || 0}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </Grid>
        </Grid>
      </Box>
  )
}

export default BotoneraCategoriesDetailPage