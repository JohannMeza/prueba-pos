import { useState } from 'react';

export const useForm = ( initialState = {} ) => {
    
    const [values, setValues] = useState(initialState);

    const reset = () => {
        setValues( initialState );
    }

    // const setData = ( data, name, value) => {
    //     setValues( {...data, [name]: value } );
    // }


    const handleInputChange = ({ target }) => {
        const { name, type, checked, value } = target; 
        setValues({
            ...values,
            [ name ]: (type === 'checkbox' || type === 'radio') ? checked : value
        });
    }

    return [ values, handleInputChange, reset, setValues ];

}