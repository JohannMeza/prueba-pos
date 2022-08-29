import React, { useEffect, useState, memo, useContext } from 'react'
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, Paper, Box, Grid, Typography } from '@mui/material';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';
import Controls from '../../../../framework/components/Controls';
import categoria from '../../../../assets/img/categoria.svg'
import subCategoria from '../../../../assets/img/subcategoria.svg'
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { makeStyles } from '@material-ui/core/styles';
import moment from 'moment';
import { UserUtil } from '../../../../util/UserUtil';
import SelectedProductsModify from '../Components/SelectedProductsModify';
import BotoneraCategoriesDetailPage from '../detail/BotoneraCategoriesDetailPage';
import BotoneraSubCategoriesDetailPage from '../detail/BotoneraSubCategoriesDetailPage';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { DateUtil } from '../../../../util/DateUtil';
import BotoneraProductsTableDetailPage from '../detail/BotoneraProductsTableDetailPage';
import { MessageUtil } from '../../../../util/MessageUtil';
import { Context } from "../../../../framework/layout/ContainerLayout";


const useStyles = makeStyles({
  inputBoton: {
    width: 100,
    height: 'max-content',
    marginRight: "4px"
  },
  descriptionCategories: {
    width: '449px',
    color: '#070942',
    lineHeight: '18.75px',
  },
  descriptionSubCategories: {
    width: '485px',
    color: '#070942',
    lineHeight: '18.75px',
  },
  viewProducts: {
    border: 0,
    color: '#070942',
    background: 'rgba(0, 0, 0, 0)',
    fontWeight: '500',
    textDecoration: 'underline',
    '&:hover': {
      fontWeight: '600'
    }
  },
  checkProducts: {
    color: '#00930f'
  }
});

const BotoneraProductAdminPage = () => {
  const classes = useStyles();
  const [countSelectedCategories, setCountSelectedCategories] = useState(0);
  const [countSelectedSubCategories, setCountSelectedSubCategories] = useState(0);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [categorieRow, setCategorieRow] = useState();
  const [subCategorieRow, setSubCategorieRow] = useState();
  const [modalCategories, setModalCategories] = useState(false);
  const [modalSubCategories, setModalSubCategories] = useState(false);
  const [modalProducts, setModalProducts] = useState(false);
  const [viewSubCategories, setViewSubCategories] = useState(false);
  const { setLoader } = useContext(Context);

  const handleClose = () => {
    setModalCategories(false);
    setModalSubCategories(false);
    setModalProducts(false);
  }

  const save = () => {
    setLoader(true);
    
    console.log ({
      FECHA_CREACION: `${DateUtil.getDateFormat()} ${moment().format('HH:mm:ss')}`,
      CATEGORIA: categories,
      SUB_CATEGORIA: subCategories,
      PRODUCTOS: products,
    })

    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 339,
      params: {
        FECHA_CREACION: `${DateUtil.getDateFormat()} ${moment().format('HH:mm:ss')}`,
        CATEGORIA: categories,
        SUB_CATEGORIA: subCategories,
        PRODUCTOS: products,
      },
      fnOk: (resp) => {   
        MessageUtil('success', 'Guardado con exito', '');
        setLoader(false);
      }
    }); 
  }

  const loadListBotoneraProductos = (queryId) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: queryId,
      params: {
        ID_CATEGORIA: 1,
      },
      fnOk: (resp) => {
        console.log(resp);
        let categorie = resp.dataObject?.CATEGORIAS;
        let subCategorie = resp.dataObject?.SUB_CATEGORIAS;
        let productos = resp.dataObject?.PRODUCTOS;
        const newCategorie = categorie.map(categorie => {
          return {
            ...categorie,
            CHECK_ORDEN: true,
            // SUB_CATEGORIA: JSON.parse(categorie.SUB_CATEGORIA)
          }
        });

        const newSubCategorie = subCategorie.map(subcategorie => {
          return {
            ...subcategorie,
            CHECK_ORDEN: true
          }
        });

        const newProductos = productos.map(producto => {
          return {
            ...producto,
            CHECK_ORDEN: true
          }
        });

        setCategories(newCategorie);
        setSubCategories(newSubCategorie);
        setProducts(newProductos);
      },
    });
  };

  useEffect(() => {
    setCountSelectedCategories(categories.length)
  }, [categories]);

  useEffect(() => {
    let contador = 0;
    subCategories.forEach(subcategorie => subcategorie.ID_CATEGORIA == categorieRow?.ID_CATEGORIA ? contador++ : null);
    setCountSelectedSubCategories(contador);
  }, [categorieRow?.ID_CATEGORIA, modalSubCategories]);

  useEffect(() => {
    loadListBotoneraProductos(340);
  }, []);
  
  return (
    <>
      <IndexLayout>
        <Grid container spacing={3} >
          <Grid item xs={12}>
            <SelectedProductsModify/>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'row', width: '95%', margin: 'auto' }} >
              <React.Fragment>
                {/* <Box style={{ backgroundColor: 'blue', width: '485px', marginRight: '65px' }}> */}
                <Box style={{ width: '485px', marginRight: '65px' }}>
                  <Controls.Title>Categorías y Subcategorías</Controls.Title>
                  <figure style={{ margin: 0, width: '345px', marginTop: '11px' }}>
                    <img style={{ width: '345px' }} src={categoria} alt="categoria" />
                    <figcaption style={{ paddingLeft: '10px', fontSize: '16px' }}>Imagén de Referencia Botonera de Categorías</figcaption>
                  </figure>
                  <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" style={{ marginTop: '28px' }} >
                    <Typography className={classes.descriptionCategories} >Puedes ingresar 9 Categorías en los botones, los demas serán visualizados en "Ver Mas"</Typography> 
                    <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4} >
                      <Box style={{ marginLeft: '31px' }}>
                        <Controls.ButtonComponent title="AÑADIR" className="button-blue" icon={ICON.ADD} onClick={() => setModalCategories(!modalCategories)} />
                      </Box>
                    </Grid>
                  </Stack>
                  <Grid item xs={12} style={{ marginTop: '20px' }}>
                    <TableCategorias
                      categories={categories}
                      setCategories={setCategories}
                      subCategories={subCategories}
                      setSubCategories={setSubCategories}
                      products={products}
                      setProducts={setProducts}
                      setCountSelectedCategories={setCountSelectedCategories}
                      setCategorieRow={setCategorieRow}
                      setViewSubCategories={setViewSubCategories}
                    />
                  </Grid>
                  <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" style={{ marginTop: '15px', marginBottom: '45px' }} >
                    <span style={{ fontWeight: '500', fontSize: '20px' }}>{`(${countSelectedCategories === 0 ? '000' : '0' + countSelectedCategories})`}</span>
                    <Typography variant='body2' sx={{ fontSize: '16px' }}>Categorías ingresadas de</Typography> 
                    <span style={{ fontWeight: '500', fontSize: '20px' }}>(09)</span>
                  </Stack>
                </Box>
                {viewSubCategories &&
                // <Box style={{ backgroundColor: 'yellow', width: '743px' }}>
                <Box style={{ width: '743px' }}>
                  <Controls.Title>Categorías y Subcategorías</Controls.Title>
                  <figure style={{ margin: 0, width: '368px', marginTop: '11px' }}>
                    <img style={{ width: '345px' }} src={subCategoria} alt="sub-categoria" />
                    <figcaption style={{ paddingLeft: '10px', fontSize: '16px' }}>Imagén de Referencia Botonera de Subcategorías</figcaption>
                  </figure>
                  <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" style={{ marginTop: '28px' }} >
                    <Typography className={classes.descriptionSubCategories}>Puedes ingresar 9 Subcategorías en los botones, los demas serán visualizados en "Ver Mas"</Typography> 
                    <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4} >
                      <Box style={{ marginLeft: '148px' }}>
                        <Controls.ButtonComponent title="AÑADIR" className="button-blue" icon={ICON.ADD} onClick={() => setModalSubCategories(!modalSubCategories)} />
                      </Box>
                    </Grid>
                  </Stack>
                  <Grid item xs={12} style={{ marginTop: '20px' }}>
                    <TableSubCategorias
                      products={products}
                      setProducts={setProducts}
                      subCategories={subCategories}
                      setSubCategories={setSubCategories}
                      setCountSelectedSubCategories={setCountSelectedSubCategories}
                      setSubCategorieRow={setSubCategorieRow}
                      setModalProducts={setModalProducts}
                      categorieRow={categorieRow}
                    />
                  </Grid>
                  <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" style={{ marginTop: '15px', marginBottom: '45px' }} >
                    <span style={{ fontWeight: '500', fontSize: '20px' }}>{`(${countSelectedSubCategories === 0 ? '000' : '0' + countSelectedSubCategories})`}</span>
                    <Typography variant='body2' sx={{ fontSize: '16px' }}>Subcategorías ingresadas de</Typography> 
                    <span style={{ fontWeight: '500', fontSize: '20px' }}>(09)</span>
                  </Stack>
                </Box>}
              </React.Fragment>
            </Paper>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <React.Fragment>
                  <Box style={{ width: '95%', margin: 'auto', marginBottom: '44px' }}>
                    <AuditoriaComponent value={[]}/>
                    <Stack spacing={2} direction="row" justifyContent="center" alignItems="center" >
                      <Controls.ButtonComponent title="VOLVER" className="button-secondary" icon={ICON.BACK}/>
                      <Controls.ButtonComponent title="GUARDAR" className="button-blue" icon={ICON.SAVE} onClick={save} />
                    </Stack>
                  </Box>
                </React.Fragment>
              </Grid>
            </Grid>
            {modalCategories &&
            <BotoneraCategoriesDetailPage
              handleOpen={modalCategories}
              handleClose={handleClose}
              categories={categories}
              setCategories={setCategories}
              countSelectedCategories={countSelectedCategories}
              setCountSelectedCategories={setCountSelectedCategories}
            />}
            {modalSubCategories &&
            <BotoneraSubCategoriesDetailPage
              handleOpen={modalSubCategories}
              handleClose={handleClose}
              subCategories={subCategories}
              setSubCategories={setSubCategories}
              countSelectedSubCategories={countSelectedSubCategories}
              setCountSelectedSubCategories={setCountSelectedSubCategories}
              categorieRow={categorieRow}
            />}
            {modalProducts &&
            <BotoneraProductsTableDetailPage
              handleOpen={modalProducts}
              handleClose={handleClose}
              products={products}
              setProducts={setProducts}
              categorieRow={categorieRow}
              subCategorieRow={subCategorieRow}
              save={save}
            />}
          </Grid>
        </Grid>
      </IndexLayout>
    </>
  )
}

const TableCategorias = ({ categories, setCategories, subCategories, setSubCategories, products, setProducts, setCountSelectedCategories, setCategorieRow, setViewSubCategories }) => {
  const classes = useStyles();

  const handleInputTableChange = (e, idCategorie) => {
    const { value } = e?.target;
    const newCategorie = categories.map(categorie => {
      if(categorie.ID_CATEGORIA == idCategorie)
        return { ...categorie, BOTON: Number(value) };
      else
        return { ...categorie };
    });
    setCategories(newCategorie);
  };

  const deleteRow = (row) => {
    const listCategories = categories.filter(categorie => categorie?.ID_CATEGORIA !== row?.ID_CATEGORIA);
    const listSubCategories = subCategories.filter(subcategorie => subcategorie?.ID_CATEGORIA !== row?.ID_CATEGORIA);
    const listProducts = products.filter(subcategorie => subcategorie?.ID_CATEGORIA !== row?.ID_CATEGORIA);
    setCategories(listCategories);
    setSubCategories(listSubCategories);
    setProducts(listProducts);
    setCountSelectedCategories(listCategories.length);
  }
  
  const headTable = [  
    { name: 'CATEGORÍA'},
    { name: 'BOTÓN'},
    { name: ''}
  ];

  return (
    <>
       <Box sx={{ width: '100%' }}>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 400 }} size="small">
            <TableHead className={"header-table"}>
              <TableRow>
                {
                  headTable?.map(head => (<TableCell align="left" key={head.name}>{head.name}</TableCell>))
                }
              </TableRow>
            </TableHead>
            <TableBody>
              {(categories?.length > 0) ? categories.map((row, i) => (
                <TableRow key={row?.ID_CATEGORIA} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell align="left">{row?.DESCRIPCION_CORTA}</TableCell>
                  <TableCell align="left" style={{ width: '50px' }}>
                    <div className={classes.inputBoton}>
                      <Controls.InputComponent
                        type="number"
                        min="0"
                        max='9'
                        name="BOTON"
                        onChange={(e) => handleInputTableChange(e, row?.ID_CATEGORIA)}
                        value={`${row?.BOTON}`}
                      />
                    </div>
                  </TableCell>
                  <TableCell align="left" style={{ width: '120px' }}>
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                      <Controls.ButtonIconComponent title="Delete" icon={ICON.DELETE} onClick={() => deleteRow(row)} />
                      <Controls.ButtonIconComponent title="subcaterogias" icon={ICON.ARROW_RIGHT} onClick={() => {
                          setCategorieRow(row);
                          setViewSubCategories(true);
                        }} 
                      />
                    </Stack>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell
                    p={10}
                    colSpan={headTable?.length + 1}
                    align="left"
                  >
                    Aquí se añadirán las categorías ingresadas
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  )
}

const TableSubCategorias = ({ subCategories, setSubCategories, products, setProducts, setCountSelectedSubCategories, setSubCategorieRow, setModalProducts, categorieRow }) => {
  const classes = useStyles();
  const [subCategorieTable, setSubCategorieTable] = useState([]);

  const handleInputTableChange = (e, index, idSubCategorie) => {
    const { value } = e?.target;
    const newSubCategorie = subCategories.map(subcategorie => {
      if(subcategorie.ID_SUB_CATEGORIA == idSubCategorie)
        return { ...subcategorie, BOTON: Number(value) };
      else
        return { ...subcategorie };
    });

    setSubCategories(newSubCategorie);
  };

  const deleteRow = (row) => {
    let contador = 0;
    const listSubCategorie = subCategories.filter(subcategorie => subcategorie?.ID_SUB_CATEGORIA !== row?.ID_SUB_CATEGORIA);
    const listProducts = products.filter(subcategorie => subcategorie?.ID_SUB_CATEGORIA !== row?.ID_SUB_CATEGORIA);
    listSubCategorie.forEach(subcategorie => subcategorie.ID_CATEGORIA == categorieRow?.ID_CATEGORIA ? contador++ : null); //Obtenemos la cantidad de Subcategorias relacionado a la Categoria
    setCountSelectedSubCategories(contador);
    setSubCategories(listSubCategorie);
    setProducts(listProducts)
  }
  
  const headTable = [  
    { name: 'SUBCATEGORÍA'},
    { name: 'BOTÓN'},
    { name: 'CONFIGURACIÓN'},
    { name: ''}
  ];

  useEffect(() => {
    const list = subCategories?.filter(subcategorie => subcategorie?.ID_CATEGORIA == categorieRow?.ID_CATEGORIA);
    setSubCategorieTable(list);
  }, [categorieRow, subCategories])

  return (
    <>
       <Box sx={{ width: '100%' }}>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 400 }} size="small">
            <TableHead className={"header-table"}>
              <TableRow>
                {
                  headTable?.map(head => (<TableCell align="left" key={head.name}>{head.name}</TableCell>))
                }
              </TableRow>
            </TableHead>
            <TableBody>
              {(subCategorieTable?.length > 0) ? subCategorieTable.map((row, i) => (
                <TableRow key={row?.ID_SUB_CATEGORIA} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell align="left">{row?.DESCRIPCION_CORTA}</TableCell>
                  <TableCell align="left" style={{ width: '50px' }}>
                    <div className={classes.inputBoton}>
                      <Controls.InputComponent
                        type="number"
                        min="0"
                        max='9'
                        name="BOTON"
                        onChange={(e) => handleInputTableChange(e, i, row?.ID_SUB_CATEGORIA)}
                        value={`${row?.BOTON}`}
                      />
                    </div>
                  </TableCell>
                  <TableCell align="left" style={{ width: '170px' }}>
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="flex-star">
                      <div className={classes.viewProducts} onClick={() => {
                        setSubCategorieRow(row);
                        setModalProducts(true);
                        }} 
                      >
                        Ver Productos
                      </div>
                      <Controls.ButtonIconComponent title="Check" className={classes.checkProducts} icon={ICON.CHECK_CIRCLE_OUTLINE} />
                    </Stack>
                  </TableCell>
                  <TableCell align="left" style={{ width: '80px' }}>
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                      <Controls.ButtonIconComponent title="Delete" icon={ICON.DELETE} onClick={() => deleteRow(row)} />
                    </Stack>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell
                    p={10}
                    colSpan={headTable?.length + 1}
                    align="left"
                  >
                    Aquí se añadirán las subcategorías ingresadas
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  )
}

const AuditoriaComponent = memo(({value}) => {
    
  const [timer, setTimer] = useState('');
  const [toggle, setToggle] = useState(true);

  useEffect(() => {
    let counter;
    if (toggle) {
      counter = setInterval(() => setTimer(timer => timer = moment().format('DD/MM/YYYY hh:mm:ss a')), 1000);
    }
    return () => {
      clearInterval(counter);
    };
  }, [toggle]);

  return (
    <>    
      <Box sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
            <h6>Creado por:</h6>
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={2} xl={1} xxl={1}>
            <h6 className='bg-base'>{value?.USERNAME || UserUtil.getUserAuth().username}</h6>
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
            <h6 className='h6-space'>Fecha Creación:</h6>                                                
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
            <h6 className='bg-base'>{ (value?.FECHA_CREACION == undefined ||value?.FECHA_CREACION == null || value?.FECHA_CREACION == '') ? timer : value?.FECHA_CREADA }</h6>                                                
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
            <h6>Fecha Modific:</h6>                                                
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
            <h6 className='bg-base'>{value?.FECHA_MODIFICADA || ''}</h6>                                                
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
            <h6>Modificado por:</h6>
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={2} xl={1} xxl={1} >
            <h6 className='bg-base'>{value?.USERNAME || ''}</h6>
          </Grid>
        </Grid>
      </Box>
      <br/>    
    </>    
  );
})
 
export default BotoneraProductAdminPage