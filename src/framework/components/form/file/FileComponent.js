import * as React from 'react';
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';

const Input = styled('input')({
  display: 'none',
});

export default function FileComponent({title, accept, icon, onChange, className, multiple, disabled}) {

  const handleChange = (e) => {

    if(onChange){
      onChange(e);
    }
    e.target.value = null
  }
  return (
      <label htmlFor="contained-button-file">
        <Input accept={accept || '*'} id="contained-button-file" multiple={multiple || false} type="file" onChange={handleChange} disabled={disabled || false}/>
        <Button className={disabled ? 'button-disabled' : (className || '')} variant="contained" component="span" size="small" startIcon={icon} disabled={disabled || false} >
            {title}
        </Button>
      </label>
  );
}