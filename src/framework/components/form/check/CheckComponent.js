import * as React from 'react';
import Checkbox from '@mui/material/Checkbox';

export const CheckComponent = ({label, name, checked, onChange}) => {
  return (
      <Checkbox 
      size="small"
      label={label  || ''}
      name={name}
      onChange={onChange}
      checked={checked}
      value={checked} />
  );
}