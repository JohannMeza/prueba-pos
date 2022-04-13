import * as React from 'react';
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';

const Input = styled('input')({
  display: 'none',
});

export default function FileComponent({title, accept, icon, onChange, className, multiple}) {
  return (
      <label htmlFor="contained-button-file">
        <Input accept={accept || '*'} id="contained-button-file" multiple={multiple || false} type="file" onChange={onChange} />
        <Button className={className || ''} variant="contained" component="span" size="small" startIcon={icon}>
            {title}
        </Button>
      </label>
  );
}