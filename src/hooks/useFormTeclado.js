import { useState, useEffect } from "react";

export const useFormTeclado = (
  initialState,
  scroll,
  dataScroll
) => {
  const [nameInputFocus, setNameInputFocus] = useState(null);
  const [dataForm, setDataForm] = useState(initialState);
  const tableRef = dataScroll ? dataScroll.table : null
  const nameElementsScroll = dataScroll ?  dataScroll.name: null
  const [dataElementSelect, setDataElementSelect] = useState({})

  const handleInputTeclado = (name, index = null, list = null) => {
    if (scroll && index) {
      if (name) {
        setNameInputFocus({ input: name, index, list })
      } else {
        alert("Name del input no especificado")
      }
    }
    else {
      if (name) {
        setNameInputFocus({ input: name, index, list })
      } else {
        alert("Name del input no especificado")
      }
    }
  }

  const resetNameInput = () => {
    setNameInputFocus(null)
  }

  return {
    nameInputFocus,
    setNameInputFocus,
    resetNameInput,
    handleInputTeclado,
    dataForm,
    setDataForm,
    tableRef,
    nameElementsScroll,
    dataElementSelect,
    setDataElementSelect
  };
};
