import * as React from 'react';
import { Button, Tooltip, IconButton } from '@mui/material';

export const ButtonIconComponent = ({title, icon, onClick, color}) => {
  
    return (
        <Tooltip title={title || ''}>
          <IconButton onClick={onClick} color={color || 'primary'} size="small">
            {icon}
          </IconButton>
        </Tooltip>
    );
}

export const ButtonComponent = ({title, icon, onClick, className}) => {
  
    return (
        <Button className={className || ''} variant="contained" startIcon={icon} onClick={onClick} size="small"> { title } </Button>
    );
}