import * as React from 'react';
import {TextField, Checkbox, Autocomplete} from '@mui/material';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';

export const SearchComponent = React.memo(({list, label, onChange, value, name, disabled, multiple, className, error = null}) => {
  const newList = [{value: 0, label: 'Seleccione'}, ...list];


  const handleChange = (ev, newValues) => { 
    if(onChange){
        const ev = {target: { name , value: newValues?.value}}
        if(multiple){
          onChange(ev, newValues);
        }
        else{
          onChange(ev);
        }
    }
  }

  const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
  const checkedIcon = <CheckBoxIcon fontSize="small" />;

  return (
        
          (multiple) ? 
          <Autocomplete
            multiple
            limitTags={2}
            className={className || ''}
            style={{ width: "100%"}}
            options={list}
            onChange={handleChange} 
            disableCloseOnSelect
            getOptionLabel={(option) => option.label ? option.label : ''}
            name={name} 
            size="small"
            value={value || []} 
            // getoptionselected={(option, val) => val.id == option.id}
            isOptionEqualToValue={(option,val) => val.value == option.value}
            renderOption={(props, option, { selected }) => (
              <li {...props}>
                <Checkbox
                  icon={icon}
                  checkedIcon={checkedIcon}
                  style={{ marginRight: 8 }}
                  checked={selected}
                />
                {option.label}
              </li>
            )}
            renderInput={(params) => (
              <TextField {...params} label={label} size="small"/>
            )}
        />
        :
        <Autocomplete
            disablePortal
            style={{ width: "100%"}}
            freeSolo
            options={newList}
            className={className || ''}
            onChange={handleChange} 
            autoHighlight
            includeInputInList
            getOptionLabel={(option) => option?.label || ''}
            name={name} 
            size="small"
            value={ (value != 0) ? newList.find(x => x.value == value) : {value: 0, label: 'Seleccione'} } 
            disabled={disabled || false}
            isOptionEqualToValue={(option,value) => option.value == value.value}
            renderInput={(params) => 
              <TextField 
              label={label}  
              inputProps={{
                ...params.inputProps,
              }}
              {...params}
              {...(error && {error:true, helperText: error})}
              />
            }
        />
        
        
        
  );
})

export default SearchComponent;