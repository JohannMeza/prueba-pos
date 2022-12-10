import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

const RadioComponent = React.memo(({label, value, onChange, name, list, row}) => {
    

  const handleChange = (ev) => {
    if(onChange){
        onChange(ev);
    }
  }

  return (
    <FormControl>
    <FormLabel id="demo-controlled-radio-buttons-group">{label || ''}</FormLabel>
        <RadioGroup
        row={row || false}
        aria-labelledby="demo-row-radio-buttons-group-label"
        name={name}
        value={value}
        onChange={handleChange}
        >
          {/* <FormControlLabel value="female" control={<Radio />} label="Female" />
        <FormControlLabel value="male" control={<Radio />} label="Male" />
        <FormControlLabel value="other" control={<Radio />} label="Other" /> */}
            {
                list.map( x => {
                   return (<FormControlLabel key={x.label} value={x.value} control={<Radio />} label={x.label} />)
                })
            }
        </RadioGroup>
    </FormControl>
  
  );
})

export default RadioComponent;