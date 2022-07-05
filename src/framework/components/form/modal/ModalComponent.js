import React from 'react';
import PropTypes from 'prop-types';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import { ICON } from '../icons/Icons';
import DialogContent from '@mui/material/DialogContent';

export const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
  },
}));

export const BootstrapDialogTitle = (props) => {
  const { children, onClose,reset, ...other} = props;
  
  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={() => {
            onClose();
            (reset? reset() : <></>);
          }}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: "#070942",
          }}
        >
          {ICON.CLOSE}
        </IconButton>
      ) : <></>}
    </DialogTitle>
  );
};

BootstrapDialogTitle.propTypes = {
  children: PropTypes.node,
};


export const ModalComponent = ({handleOpen, handleClose, children, title, reset, backDrop, maxWidth, addClass}) => {

  return (
    <>
      <BootstrapDialog
        onClose={(ev,reason) => {
          if(backDrop){
            handleClose()
          }
        }}
        open={handleOpen}   
        maxWidth={maxWidth || "md"}     
      >
        <BootstrapDialogTitle className={`css-font-blue-light ${addClass}`} onClose={handleClose} reset={reset}>
          {title}
        </BootstrapDialogTitle>
        <DialogContent dividers>
          {children}
        </DialogContent>
      </BootstrapDialog> 
    </>
  );
}