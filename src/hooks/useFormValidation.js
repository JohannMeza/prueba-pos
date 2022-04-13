import { useState } from 'react';
/**
 * Este Hook nos servirá para validar inputs, cambios al state y reset al form
 * return{
 * data,
 * setData,
 * errors,
 * setErrors,
 * handleInputFormChange,
 * resetForm
 * }
 * 
 */
export const useFormValidation = (initialState = {}, validateOnChange = false, validate) => {


    const [data, setData] = useState(initialState);
    const [errors, setErrors] = useState({});

    const handleInputFormChange = e => {
        const { name, value, type, checked } = e.target;
        setData({...data, [name]: (type == 'checkbox' || type == 'radio') ? checked : value});

        if (validateOnChange){
            validate({[name]: value })
        }
    }

    const resetForm = () => {
        setData(initialState);
        setErrors({})
    }


    return {
        data,
        setData,
        errors,
        setErrors,
        handleInputFormChange,
        resetForm
    }
}