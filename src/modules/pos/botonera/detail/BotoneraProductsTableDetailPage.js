import React, { useEffect, useState, memo } from 'react'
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
  Paper, 
  Box,
  Typography
} from "@mui/material";
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { makeStyles } from "@material-ui/core/styles";
import { BootstrapDialog, BootstrapDialogTitle } from "../../../../framework/components/form/modal/ModalComponent";
import { MessageUtil } from '../../../../util/MessageUtil';
import productos from '../../../../assets/img/botones-producto.png'
import BotoneraProductsDetailPage from './BotoneraProductsDetailPage';

const useStyles = makeStyles({
  descriptionCategories: {
    width: '335px',
    color: '#070942',
    lineHeight: '18.75px',
  },
  inputBoton: {
    width: 100,
    height: 'max-content',
    marginRight: "4px"
  },
  keypadProduct: {
    width: '100%',
    maxHeight: '167px'
  }
});

const BotoneraProductsTableDetailPage = ({ 
  handleOpen, 
  handleClose, 
  products, 
  setProducts, 
  categorieRow,
  subCategorieRow,
  categories, 
  setCategories,
  index
}) => {
  const classes = useStyles();
  const [ countSelectedProducts, setCountSelectedProducts ] = useState(0);

  const [modalProducts2, setModalProducts2] = useState(false);

  const handleCloseProduct = () => {
    setModalProducts2(false);
  }

  
  const handleInputChange = () => {

  }

  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={handleOpen}
        fullWidth={true}
        maxWidth={"xl"}
      >
        <BootstrapDialogTitle
          onClose={handleClose}
        >
          BOTONERA DE PRODUCTOS
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <Grid item xs={12}>
            <React.Fragment>                                      
              <Box style={{ width: '95%', margin: 'auto', marginTop: '15px' }} >
                <Grid container spacing={2}>
                  <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" style={{ width: '460px' }} >
                    <span style={{ marginRight: '24px' }}>CATEGORÍA</span>
                    <Grid item xs={12} sm={6} md={4} lg={12} xl={12} xxl={12}>
                      <Controls.InputComponent name="ID_CATEGORIA" onChange={(e) => handleInputChange(e)} value={categorieRow?.DESCRIPCION_CORTA} disabled={true} />
                    </Grid>  
                  </Stack>
                  <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" style={{ width: '500px', marginLeft: '30px' }} >
                    <span style={{ marginRight: '24px' }} >SUBCATEGORÍA</span>
                    <Grid item xs={12} sm={6} md={4} lg={12} xl={12} xxl={12}>
                      <Controls.InputComponent name="ID_SUB_CATEGORIA" onChange={(e) => handleInputChange(e)} value={subCategorieRow?.DESCRIPCION_LARGA} disabled={true} />
                    </Grid>  
                  </Stack>
                </Grid>
              </Box>
              <Box style={{ width: '95%', margin: 'auto', marginTop: '15px' }} >
                <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" style={{ marginTop: '28px' }} >
                  <Typography className={classes.descriptionCategories} >Selecciona los 14 Productos que deseas visualizar en la botonera</Typography> 
                  <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4} >
                    <Box style={{ marginLeft: '31px' }}>
                      <Controls.ButtonComponent title="AÑADIR" className="button-blue" icon={ICON.ADD} onClick={() => {
                        setModalProducts2(true);
                        }} />
                    </Box>
                  </Grid>
                </Stack>
              </Box>
            </React.Fragment>
          </Grid>
          <Box style={{ display: 'flex', flexDirection: 'row' }}>
            {/* <Box style={{ backgroundColor: 'yellow', width: '510px' }}> */}
            <Box style={{ width: '510px' }}>
              <Grid item xs={12} sm={6} md={4} lg={12} xl={12} xxl={12}>
                <TableProducts
                  list={products}
                  setList={setProducts}
                  countSelectedProducts={countSelectedProducts}
                  setCountSelectedProducts={setCountSelectedProducts}
                />
              </Grid>
            </Box>
            <Box style={{ marginLeft: '168px' }}>
              <figure style={{ margin: 0, width: '345px', marginTop: '11px' }}>
                <img className={classes.keypadProduct} src={productos} alt="botonera-producto" />
                <figcaption style={{ paddingLeft: '10px', fontSize: '16px' }}>Imagén de Referencia Botonera de Productos</figcaption>
              </figure>
            </Box>
          </Box>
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
              handleClose();
              }} 
            />
            <Controls.ButtonComponent title="GUARDAR" className={"button-principal"} icon={ICON.SAVE} />
          </Stack>
        </DialogContent>
      </BootstrapDialog>
      {modalProducts2 &&
      <BotoneraProductsDetailPage
        handleOpen={modalProducts2}
        handleClose={handleCloseProduct}
        products={products}
        setProducts={setProducts}
        countSelectedProducts={countSelectedProducts}
        setCountSelectedProducts={setCountSelectedProducts}
        categorieRow={categorieRow}
        subCategorieRow={subCategorieRow}

        categories={categories}
        setCategories={setCategories}
        index={index}
      />}
    </>
  )
}

const TableProducts = ({ 
  list, 
  setList, 
  countSelectedProducts, 
  setCountSelectedProducts, 
  subCategoriesTemporary,
  setSubCategoriesTemporary }) => {
  const classes = useStyles();

  const handleInputTableChange = (e, index, row) => {
    const { checked } = e?.target;
    const new_list = list.map(subcategorie => {
      if (subcategorie.ID_SUB_CATEGORIA === row.ID_SUB_CATEGORIA) 
        return { ...subcategorie, CHECK_ORDEN: checked }
      else 
        return { ...subcategorie }
    });

    let idSubCAtegoria = new_list[index]['ID_SUB_CATEGORIA'];

    if (checked) {
      if (countSelectedProducts === 9)
        return MessageUtil("warning","Alerta", "No es posible agregar mas subcategorias!");

      setSubCategoriesTemporary([...subCategoriesTemporary, {...row, CHECK_ORDEN: checked}])
      setCountSelectedProducts(subCategoriesTemporary.length + 1);
    }
    else {
      const subCategoriesSelected = subCategoriesTemporary.filter(categorie => categorie.ID_SUB_CATEGORIA != idSubCAtegoria);
      setSubCategoriesTemporary(subCategoriesSelected);
      setCountSelectedProducts(subCategoriesSelected.length);
    }

    setList(new_list);
  };

  const HeaderTableProducts = [
    { name: 'PRODUCTO'},
    { name: 'BOTÓN'},
    { name: ''}
  ]
  
  return (
      <Box style={{ width: '97%', margin: 'auto', marginTop: '20px' }} >
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 490 }} size="small" aria-label="a dense table">
                <TableHead className={"header-table"}>
                  <TableRow>
                    {
                      HeaderTableProducts?.map( head => ( <TableCell align="left" key={head.name}>{head.name}</TableCell> ))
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
                      <TableCell align="left" >{row?.NOMBRE_CORTO}</TableCell>                  
                      <TableCell align="left" style={{ width: '50px' }}>
                        <div className={classes.inputBoton}>
                          <Controls.InputComponent
                            type="number"
                            min="0"
                            max='9'
                            name="BOTON"
                            onChange={(e) => handleInputTableChange(e, i)}
                            value={`${row?.BOTON}`}
                          />
                        </div>
                      </TableCell>    
                      <TableCell align="left" style={{ width: '90px' }}>
                        <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                          <Controls.ButtonIconComponent title="Delete" icon={ICON.DELETE} />
                        </Stack>
                      </TableCell>                    
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell
                        p={10}
                        colSpan={HeaderTableProducts.length}
                        align="center"
                      >
                        No hay datos
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </Grid>
      </Box>
  )
}

export default BotoneraProductsTableDetailPage