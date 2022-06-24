import * as React from 'react';
import { Button, Tooltip, IconButton } from '@mui/material';
import { UserUtil } from '../../../../util/UserUtil';

export const ButtonIconComponent = ({title, icon, onClick, color, disabled,className}) => {
  
    const handleClick = (e) => {
      if(onClick) {
        onClick(e);
      }
    }
    

    return (
        <Tooltip title={title || ''} placement="top">
          <IconButton className={className || 'css-font-blue'} onClick={handleClick} color={color || 'primary'} size="small" disabled={disabled || false} >
            {icon}
          </IconButton>
        </Tooltip>
    );
}

export const ButtonComponent = ({title, icon, onClick, className, disabled, size, sx, value, type}) => {
  const handleClick = (e) => {
    if(onClick) {
      onClick(e);
    }
  }

    return (
        <Button type={type || "button"} sx={sx} disabled={disabled || false} className={className || 'button-principal'} variant="contained" startIcon={icon} onClick={handleClick} size={size || "small"} value={value}> { title } </Button>
    );
}