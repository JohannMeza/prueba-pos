import React, { useEffect, useState } from 'react'
import clsx from "clsx";
import {
  Grid,
  Table,
  DialogContent,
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

const BotoneraSubCategoriesDetailPage = ({ 
  handleOpen, 
  handleClose, 
  subCategories, 
  setSubCategories, 
  countSelectedSubCategories,
  setCountSelectedSubCategories,
  categorieRow,
}) => {
  const [ listSubCategories, setListSubCategories ] = useState([]);
  const [ listSubCategoriesTable, setListSubCategoriesTable ] = useState([]); // Se almacenan las subcategorias de esa vista (10)
  // (subCategoriesTemporary) Almacena subcategorias que se van agregando, se cargan de mnanera automatica las que ya existen en la categoria
  const [ subCategoriesTemporary, setSubCategoriesTemporary ] = useState([]); 
  // (idSubCategorieCanceled) Almacena id de las subcategorias que se retiran con el check_orden
  const [ idSubCategorieCanceled, setIdSubCategorieCanceled ] = useState([]);
  const [ registro, setRegistro ] = useState([]); // Se registran los nuevas subcategorias que se van añadiendo
  const [ subCategorieSelected, setSubCategorieSelected ] = useState(0);
  const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );

  const loadListSubCategorie = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 324,
      params: { ID_CATEGORIA: categorieRow?.ID_CATEGORIA},
      fnOk: (resp) => {
        setListSubCategories(resp.dataList);
      }
    });  
  };

  const checkOrdenSubCategorie = (subcategorie) => {
    const idSubCategories = [];
    
    //Insertamos los IDS de las subcategorias a idSubCategories
    // subCategories.forEach(subcategories => idSubCategories.push(subcategories.ID_SUB_CATEGORIA));

    //Insertamos los IDS de las subCategoriesTemporary a idSubCategoriesTemporary
    subCategories.forEach(subcategorie => {
      if(!idSubCategorieCanceled.includes(subcategorie.ID_SUB_CATEGORIA)) 
      idSubCategories.push(subcategorie.ID_SUB_CATEGORIA);
    });

    // Le colocamos CHECK_ORDEN: true a todas las subcategorias que coincidan con el ID_SUB_CATEGORIA
    const newSubCategorieTable = subcategorie.map(subcategorie => {
      if(idSubCategories.includes(subcategorie.ID_SUB_CATEGORIA)){
          return { ...subcategorie, CHECK_ORDEN: true }
        } else {
          return { ...subcategorie }
        }
    });

    let values = {
      idSubCategories,
      newSubCategorieTable
    }

    return values;
  }

  const loadListTableSubCategories = (rowsPerPage, page, ID_SUB_CATEGORIA) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 337,
      IsPaginated: true,
      StartRow: rowsPerPage,
      EndRow: page,
      OrderBy: '',
      params: { ID_CATEGORIA: categorieRow?.ID_CATEGORIA, ID_SUB_CATEGORIA },
      fnOk: (resp) => {
        let subCategoriesFetch = resp.dataList;
        const { idSubCategories, newSubCategorieTable } = checkOrdenSubCategorie(subCategoriesFetch);
        const idSubCategoriesTemporary = [];
        const newSubCategoriesTemporary = [...subCategoriesTemporary];

        //Insertamos los IDS de las subcategorias temporales a idSubCategoriesTemporary
        newSubCategoriesTemporary.forEach(subcategoriesTemporary => idSubCategoriesTemporary.push(subcategoriesTemporary.ID_SUB_CATEGORIA));

        /* Le colocamos CHECK_ORDEN: true a todas las subcategorias que coincidan con el ID_SUB_CATEGORIA del array idSubCategoriesTemporary, asi 
          podemos seguir marcando subcategorias */
        const newSubCategorieTableTemporary = newSubCategorieTable.map(subcategorie => {
          if(idSubCategoriesTemporary.includes(subcategorie.ID_SUB_CATEGORIA)){
              return { ...subcategorie, CHECK_ORDEN: true }
            } else {
              return { ...subcategorie }
            }
        });

        //Recorriendo agregamos los subcategorias a la newSubCategoriesTemporary 
        newSubCategorieTableTemporary.forEach(subcategorie => {
          if(idSubCategories.includes(subcategorie.ID_SUB_CATEGORIA)){
              if(!idSubCategoriesTemporary.includes(subcategorie.ID_SUB_CATEGORIA))
                newSubCategoriesTemporary.push({ ...subcategorie })
            }
        });

        setListSubCategoriesTable(newSubCategorieTableTemporary);
        setSubCategoriesTemporary(newSubCategoriesTemporary);
        setPagination({total: resp.total, page, rowsPerPage});
      }
    });
  }

  const onChangePage = (ev, page) => {
    loadListTableSubCategories(pagination.rowsPerPage, page, 0);
  }

  const onChangeRow = (ev) => {
    loadListTableSubCategories(ev?.target?.value, 0, 0);
  }

  const confirmSubCategories = () => {
    const subCategorieFilter = [];
    const subCategorieFilterExistente = [];
    
    /* Separamos las subcategorias que ya tenemos seleccionada de esta categoria (categorieRow.ID_CATEGORIA) de toda el arreglo de SUBCATEGRIAS */
    subCategories.forEach(subcategorie => {
      if(subcategorie?.ID_CATEGORIA !== categorieRow?.ID_CATEGORIA) {
        subCategorieFilter.push({...subcategorie});
      } else {
        subCategorieFilterExistente.push({...subcategorie});
      }
    });
    // console.log('Filter');
    // console.log(subCategorieFilter);
    // console.log('existente');
    // console.log(subCategorieFilterExistente);
    
    // console.log('temporal');
    // console.log(subCategoriesTemporary);

    /* Separamos las subcategorias que ya tenemos seleccionada de esta categoria (categorieRow.ID_CATEGORIA) de las que hemos cambiado en el modal, para asi 
    mantener el numero de boton de las ya existentes */
    const newSubCategorieTableA = []
    subCategorieFilterExistente.forEach(registroSub => {
      subCategoriesTemporary.forEach(subcategorie => {
        if(registroSub?.ID_SUB_CATEGORIA == subcategorie?.ID_SUB_CATEGORIA) 
          newSubCategorieTableA.push({...registroSub});
      });
    })

    // console.log('newSubCategorieTableA');
    // console.log(newSubCategorieTableA);

    /* Juntamos las subcategorias existentes q aun no se an quitado con los que se van agregando (registro) */
    const newCategorieTable = [...newSubCategorieTableA, ...registro ];   


    /* Juntamos las subcategorias registradas de otraa categorias distintas a (categorieRow.ID_CATEGORIA) con la que hemos sellecionado en esta para ingresarlos 
    al arreglo principal de SUBCATEGORIAS*/
    const unionSubCategories = [...subCategorieFilter, ...newCategorieTable ];   


    setCountSelectedSubCategories(newCategorieTable?.length);
    setSubCategories(unionSubCategories);
    handleClose();
  }
  
  useEffect(() => {
    loadListSubCategorie();
    loadListTableSubCategories(pagination.rowsPerPage, pagination.page, 0);
  }, []);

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
                      <Controls.InputComponent label="Categoría" name="ID_CATEGORIA" value={categorieRow?.DESCRIPCION_CORTA} disabled={true} />
                    </Grid>  
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                      <Controls.SearchComponent
                        label="Ingrese Subcategoría"
                        list={listSubCategories || []}
                        value={subCategorieSelected}
                        onChange={(e, newva) => {
                          setSubCategorieSelected(e.target.value)
                        }}
                      />
                    </Grid>  
                  </Grid>
                </Box>
                <br/>  
                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                  <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.CANCEL} onClick={() => setSubCategorieSelected(0)} />
                  <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => loadListTableSubCategories(pagination.rowsPerPage, pagination.page, subCategorieSelected)} />
                </Stack>
              </React.Fragment>
            </Paper>
          </Grid>
          <TableSubCategories
            list={listSubCategoriesTable}
            setList={setListSubCategoriesTable}
            total={pagination.total} 
            rowsPerPage={pagination.rowsPerPage} 
            page={pagination.page}
            onChangePage={onChangePage}
            onChangeRow={onChangeRow}
            setCountSelectedSubCategories={setCountSelectedSubCategories}
            subCategoriesTemporary={subCategoriesTemporary}
            setSubCategoriesTemporary={setSubCategoriesTemporary}
            idSubCategorieCanceled={idSubCategorieCanceled}
            setIdSubCategorieCanceled={setIdSubCategorieCanceled}
            countSelectedSubCategories={countSelectedSubCategories}
            registro={registro}
            setRegistro={setRegistro}
          />
          <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" style={{ margin: 'auto', marginTop: '15px', marginBottom: '40px', width: '97%'}} >
            <span style={{ fontWeight: '500', fontSize: '20px' }}>{`(${countSelectedSubCategories === 0 ? '000' : '0' + countSelectedSubCategories})`}</span>
            <Typography variant='body2' sx={{ fontSize: '16px' }}>Subcategorías ingresadas de</Typography> 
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
              setCountSelectedSubCategories(subCategories.length);
              handleClose();
              }} 
            />
            <Controls.ButtonComponent title="SELECCIONAR" className={"button-principal"} icon={ICON.CHECK} onClick={confirmSubCategories} />
          </Stack>
        </DialogContent>
      </BootstrapDialog>
    </>
  )
}

const TableSubCategories = ({ 
  list, 
  setList, 
  rowsPerPage, 
  page, 
  total, 
  onChangePage, 
  onChangeRow, 
  setCountSelectedSubCategories, 
  subCategoriesTemporary,
  setSubCategoriesTemporary,
  idSubCategorieCanceled,
  setIdSubCategorieCanceled,
  countSelectedSubCategories,
  registro,
  setRegistro
}) => {
  const [ checkAll, setCheckAll ] = useState(false);
  const classes = useStyles();

  const handleInputTableChange = (e, index, row) => {
    const idSubCategoriesCanceledSelected = []; //Guardamos los ID_SUB_CATEGORIA para que cuando cambiemos de pagina no se vuelva a seleccionar lo deselecionado.
    const { checked } = e?.target;
    const new_list = list.map(subcategorie => {
      if (subcategorie.ID_SUB_CATEGORIA === row.ID_SUB_CATEGORIA) {
        if(!checked && !idSubCategorieCanceled.includes(subcategorie.ID_SUB_CATEGORIA)) idSubCategoriesCanceledSelected.push(subcategorie.ID_SUB_CATEGORIA);
        return { ...subcategorie, CHECK_ORDEN: checked }
      }
      else 
        return { ...subcategorie }
    });

    let idSubCAtegoria = new_list[index]['ID_SUB_CATEGORIA'];

    if (checked) {
      if (countSelectedSubCategories === 9)
        return MessageUtil("warning","Alerta", "No es posible agregar mas subcategorias!");

      setSubCategoriesTemporary([...subCategoriesTemporary, {...row, CHECK_ORDEN: checked, BOTON: 0}]);
      setRegistro([...registro, {...row, CHECK_ORDEN: checked, BOTON: 0}]);
      setCountSelectedSubCategories(subCategoriesTemporary.length + 1);
    }
    else {
      const subCategoriesSelected = subCategoriesTemporary.filter(categorie => categorie.ID_SUB_CATEGORIA != idSubCAtegoria);
      const subCategoriesSelectedRegistro = registro.filter(categorie => categorie.ID_SUB_CATEGORIA != idSubCAtegoria);
      setSubCategoriesTemporary(subCategoriesSelected);
      setRegistro(subCategoriesSelectedRegistro);
      setCountSelectedSubCategories(subCategoriesSelected.length);
    }
    setIdSubCategorieCanceled([...idSubCategorieCanceled, ...idSubCategoriesCanceledSelected]);
    setList(new_list);
  };
  
  const handleChangeCheckAll = (e) => {
    const { checked } = e?.target;
    const new_list = list.map( subcategorie => {
      return {
        ...subcategorie,
        CHECK_ORDEN: checked
      }
    })
    setCheckAll(checked);
    setList(new_list);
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
    { name: 'SUBCATEGORÍA'}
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
                    <TableRow key={row?.ID_SUB_CATEGORIA} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} 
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

export default BotoneraSubCategoriesDetailPage