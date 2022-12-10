import * as React from 'react';
import TextField from '@mui/material/TextField';

const TextAreaComponent = ({label, value, onChange, name, row}) => {

  const handleChange = (ev) => {
    if(onChange){
        onChange(ev);
    }
  }

  return (
      <TextField id="outlined-multiline-flexible" label={label} variant="outlined" size="small" name={name} onChange={handleChange} value={ value } multiline rows={ row || 3} fullWidth/>

  );
}

export default TextAreaComponent;