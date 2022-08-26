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

  const handleClickCard = (el, toggle = null, className = "elementSelect") => {
    if (toggle) {
      (dataElementSelect === el) ? setDataElementSelect(null) : setDataElementSelect(el);
    }  

    if (!toggle) {
      setDataElementSelect(el)
    }
      

    if (document.querySelector(`${nameElementsScroll}.${className}`)) {
      document
        .querySelector(`${nameElementsScroll}.${className}`)
        .classList.remove(`${className}`);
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
    setDataElementSelect,
    handleClickCard
  };
};
