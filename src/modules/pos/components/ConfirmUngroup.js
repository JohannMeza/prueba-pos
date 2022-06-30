import React, { useEffect, useState, memo } from 'react';
import { Grid, Stack, Paper, Box, Button, DialogContent, DialogActions, Typography } from '@mui/material';
import { UserUtil } from '../../../util/UserUtil';
import IconButton from '@mui/material/IconButton';
import {  BootstrapDialog } from "../../../framework/components/form/modal/ModalComponent";
import { ICON } from '../../../framework/components/form/icons/Icons';

export const ConfirmUngroup = ({ handleClose, handleOpen }) => {

  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={handleOpen}
        fullWidth={true}
        maxWidth={"sm"}
      >
        <Box style={{ width: '95%', height: '20px', margin: '10px auto', position: 'relative' }} >
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: 'absolute',
              right: '-10px',
              top: '-10px',
              color: "#070942",
            }}
          >
            {ICON.CLOSE}
          </IconButton>
        </Box>
        <DialogContent>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <React.Fragment>
              <Box style={{ textAlign: 'center', marginBottom: '20px' }}>
                <Typography variant="subtitle1" color="initial">¿Deseas desagrupar el producto?</Typography>
              </Box>
            </React.Fragment>
          </Grid>
          <DialogActions>
            <Stack
              p={1}
              spacing={2}
              width="100%"
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              <Button
                className={"button-secondary"}
                variant="contained"
                onClick={() => {
                  handleClose();
                }}
              >
                Volver
              </Button>
              <Button
                className={"button-blue"}
                variant="contained"
                onClick={() => {
                  alert("confirmado");
                }}
              >
                Confirmar
              </Button>
            </Stack>
          </DialogActions>
        </DialogContent>  
      </BootstrapDialog>
    </>
  )
};
