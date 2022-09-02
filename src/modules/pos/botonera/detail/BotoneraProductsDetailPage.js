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

const BotoneraProductsDetailPage = ({ 
  handleOpen, 
  handleClose, 
  products, 
  setProducts, 
  countSelectedProducts,
  setCountSelectedProducts,
  categorieRow,
  subCategorieRow,
}) => {
  const [ listSubCategories, setListSubCategories ] = useState([]);
  const [ listProductsTable, setListProductsTable ] = useState([]); // Se almacenan las productos de esa vista (10)
  const [ subProductsTemporary, setProductsTemporary ] = useState([]);
  const [ idProductsCanceled, setIdProductsCanceled ] = useState([]);
  const [ registro, setRegistro ] = useState([]);
  const [ subCategorieSelected, setSubCategorieSelected ] = useState(0);
  const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );

  const loadListProducts = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 325,
      params: { 
        ID_CATEGORIA: categorieRow?.ID_CATEGORIA, 
        ID_SUB_CATEGORIA: subCategorieRow?.ID_SUB_CATEGORIA
      },
      fnOk: (resp) => {
        setListSubCategories(resp.dataList);
      }
    });  
  }

  const checkOrdenProducts = (productsFetch) => {
    const idProducts = [];
    //Insertamos los IDS de las products a idProducts
    products.forEach(subcategorie => {
      if(!idProductsCanceled.includes(subcategorie.ID_PRODUCTO)) 
      idProducts.push(subcategorie.ID_PRODUCTO);
    });

    // Le colocamos CHECK_ORDEN: true a todas las subcategorias que coincidan con el ID_PRODUCTO
    const newProductsTable = productsFetch.map(product => {
      if(idProducts.includes(product.ID_PRODUCTO)){
          return { ...product, CHECK_ORDEN: true }
        } else {
          return { ...product }
        }
    });

    console.log(newProductsTable);

    let values = {
      idProducts,
      newProductsTable
    }

    return values;
  }

  const loadListTableSubCategories = (rowsPerPage, page, ID_PRODUCTO) => {
    console.log(categorieRow?.ID_CATEGORIA);
    console.log(categorieRow?.ID_SUB_CATEGORIA);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 338,
      IsPaginated: true,
      StartRow: rowsPerPage,
      EndRow: page,
      OrderBy: '',
      params: { 
        ID_CATEGORIA: categorieRow?.ID_CATEGORIA, 
        ID_SUB_CATEGORIA: subCategorieRow?.ID_SUB_CATEGORIA,
        ID_PRODUCTO
      },
      fnOk: (resp) => {
        let productsFetch = resp.dataList;

        const { idProducts, newProductsTable } = checkOrdenProducts(productsFetch);
        const idProductsTemporary = [];
        const newProductsTemporary = [...subProductsTemporary];

        //Insertamos los IDS de las subcategorias temporales a idProductsTemporary
        newProductsTemporary.forEach(productTemporary => idProductsTemporary.push(productTemporary.ID_PRODUCTO));

        /* Le colocamos CHECK_ORDEN: true a todas las productos que coincidan con el ID_PRODUCTO del array idProductsTemporary, asi 
          podemos seguir marcando productos */
        const newSubCategorieTableTemporary = newProductsTable.map(product => {
          if(idProductsTemporary.includes(product.ID_PRODUCTO)){
              return { ...product, CHECK_ORDEN: true }
            } else {
              return { ...product }
            }
        });

        //Recorriendo agregamos los subcategorias a la newProductsTemporary 
        newSubCategorieTableTemporary.forEach(product => {
          if(idProducts.includes(product.ID_PRODUCTO)){
              if(!idProductsTemporary.includes(product.ID_PRODUCTO))
                newProductsTemporary.push({ ...product })
            }
        });
        

        setListProductsTable(newSubCategorieTableTemporary);
        setProductsTemporary(newProductsTemporary);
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
    const productsFilter = [];
    const subCategorieFilterExistente = [];
    
    // Retiramos las subcategorias de "subCategories"
    products.forEach(product => {
      // if((product.ID_CATEGORIA !== categorieRow.ID_CATEGORIA) && (product.ID_SUB_CATEGORIA !== subCategorieRow.ID_SUB_CATEGORIA)) 
      if(product.ID_SUB_CATEGORIA !== subCategorieRow.ID_SUB_CATEGORIA) 
        productsFilter.push({...product});
      else
        subCategorieFilterExistente.push({...product});
    });

    // console.log('Filter');
    // console.log(productsFilter);
    // console.log('existente');
    // console.log(subCategorieFilterExistente);
    
    // console.log('temporal');
    // console.log(subProductsTemporary);

    // const newCategorieTable = subProductsTemporary.map(product => {
    //   return {
    //     ...product,
    //     BOTON: 0,
    //     CHECK_ORDEN: true
    //   }
    // });

    const newSubCategorieTableA = []
    subCategorieFilterExistente.forEach(registro => {
      subProductsTemporary.forEach(subcategorie => {
        if(registro?.ID_PRODUCTO == subcategorie?.ID_PRODUCTO) 
          newSubCategorieTableA.push({...registro});
      });
    })

    // console.log('newSubCategorieTableA');
    // console.log(newSubCategorieTableA);

    const newCategorieTable = [...newSubCategorieTableA, ...registro ];   

    const unionProducts = [...productsFilter, ...newCategorieTable ]; 

    setCountSelectedProducts(newCategorieTable?.length);
    setProducts(unionProducts);
    handleClose();
    
    // const idSubCategorie = [];
    // const subCategorieFilter = [];
    // const newProducts = products.filter(product => {
    //   return {
    //     ...product
    //   }
    // });

    // const newCategorieTable = subProductsTemporary.map(product => {
    //   return {
    //     ...product,
    //     BOTON: 0,
    //     CHECK_ORDEN: true
    //   }
    // });
    // console.log(newProducts);
    // console.log(newCategorieTable);

    // const unionSubCategories = [...newProducts, ...newCategorieTable ];

    // // Ingresamos el ID_PRODUCTO al array "idSubCategorie" para no ingresar repetidos
    // unionSubCategories.forEach(subcategorie => {
    //   if(!idSubCategorie.includes(subcategorie.ID_PRODUCTO))
    //     idSubCategorie.push(subcategorie.ID_PRODUCTO);
    // });

    // // Ingresamos los productos por ID_PRODUCTO una sola ves si ahi repetidos lo descarta
    // unionSubCategories.forEach(subcategorie => {
    //   if(idSubCategorie.includes(subcategorie.ID_PRODUCTO)) {
    //   let indice = idSubCategorie.indexOf(subcategorie.ID_PRODUCTO); // Obtenemos el indice del ID_PRODUCTO
    //     subCategorieFilter.push({...subcategorie});
    //     idSubCategorie.splice(indice, 1); // Retiramos del array el ID_PRODUCTO
    //   }
    // });

    // console.log(idSubCategorie);
    // console.log(unionSubCategories);

    // setCountSelectedProducts(newCategorieTable?.length);
    // setProducts(subCategorieFilter);
    // handleClose();
  }
  
  useEffect(() => {
    loadListProducts();
    loadListTableSubCategories(pagination.rowsPerPage, pagination.page, 0);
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
                      <Controls.InputComponent label="Categoría" name="ID_CATEGORIA" value={categorieRow?.DESCRIPCION_CORTA} disabled={true} />
                    </Grid>  
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                      <Controls.InputComponent label="Subcategoría" name="ID_SUB_CATEGORIA" value={subCategorieRow?.DESCRIPCION_CORTA} disabled={true} />
                    </Grid>  
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                      <Controls.SearchComponent
                        label="Ingrese Producto"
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
          <TableProducts
            // list={listProductsTable}
            list={listProductsTable}
            setList={setListProductsTable}
            total={pagination.total} 
            rowsPerPage={pagination.rowsPerPage} 
            page={pagination.page}
            onChangePage={onChangePage}
            onChangeRow={onChangeRow}
            countSelectedProducts={countSelectedProducts}
            setCountSelectedProducts={setCountSelectedProducts}
            subProductsTemporary={subProductsTemporary}
            setProductsTemporary={setProductsTemporary}
            idProductsCanceled={idProductsCanceled}
            setIdProductsCanceled={setIdProductsCanceled}
            registro={registro}
            setRegistro={setRegistro}
          />
          <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" style={{ margin: 'auto', marginTop: '15px', marginBottom: '40px', width: '97%'}} >
            <span style={{ fontWeight: '500', fontSize: '20px' }}>{`(${countSelectedProducts === 0 ? '000' : '0' + countSelectedProducts})`}</span>
            <Typography variant='body2' sx={{ fontSize: '16px' }}>Productos seleccionados de</Typography> 
            <span style={{ fontWeight: '500', fontSize: '20px' }}>(14)</span>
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
              setCountSelectedProducts(products.length);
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

const TableProducts = ({ 
  list, 
  setList, 
  rowsPerPage, 
  page, 
  total, 
  onChangePage, 
  onChangeRow, 
  countSelectedProducts,
  setCountSelectedProducts, 
  subProductsTemporary,
  setProductsTemporary,
  idProductsCanceled,
  setIdProductsCanceled,
  registro,
  setRegistro
}) => {
  const [ checkAll, setCheckAll ] = useState(false);
  const classes = useStyles();

  const handleInputTableChange = (e, index, row) => {
    const idProductsCanceledSelected = []; //Guardamos los ID_PRODUCTO para que cuando cambiemos de pagina no se vuelva a seleccionar lo deselecionado.
    const { checked } = e?.target;
    const new_list = list.map(subcategorie => {
      if (subcategorie.ID_PRODUCTO === row.ID_PRODUCTO) {
        if(!checked && !idProductsCanceled.includes(subcategorie.ID_PRODUCTO)) idProductsCanceledSelected.push(subcategorie.ID_PRODUCTO);
        return { ...subcategorie, CHECK_ORDEN: checked }
      }
      else 
        return { ...subcategorie }
    });

    let idProducto = new_list[index]['ID_PRODUCTO'];

    if (checked) {
      // if (countSelectedProducts === 14)
      //   return MessageUtil("warning","Alerta", "No es posible agregar mas productos!");

      setProductsTemporary([...subProductsTemporary, {...row, CHECK_ORDEN: checked, BOTON: 0}]);
      setRegistro([...registro, {...row, CHECK_ORDEN: checked, BOTON: 0}]);
      setCountSelectedProducts(subProductsTemporary.length + 1);
    }
    else {
      const subCategoriesSelected = subProductsTemporary.filter(categorie => categorie.ID_PRODUCTO != idProducto);
      const productosSelectedRegistro = registro.filter(categorie => categorie.ID_PRODUCTO != idProducto);
      setProductsTemporary(subCategoriesSelected);
      setRegistro(productosSelectedRegistro);
      setCountSelectedProducts(subCategoriesSelected.length);
    }

    setIdProductsCanceled([...idProductsCanceled, ...idProductsCanceledSelected]);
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
    { name: 'PRODUCTO'}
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
                    <TableRow key={row?.ID_PRODUCTO} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} 
                      className={clsx(classes.input, {
                        [classes.activate]: (row?.CHECK_ORDEN)
                      })}
                    >
                      <TableCell align="left"><Controls.CheckComponent checked={row?.CHECK_ORDEN || false} name="CHECK_ORDEN" onChange={(e) => handleInputTableChange(e, i, row)}/> </TableCell>             
                      <TableCell align="left" className={classes.headerCodigo} >{row?.CODIGO_PRODUCTO}</TableCell>                  
                      <TableCell align="left">{row?.NOMBRE_CORTO}</TableCell>                           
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

export default BotoneraProductsDetailPage