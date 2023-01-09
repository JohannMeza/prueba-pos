import React, { useState, useEffect } from 'react';
import Controls from '../../../framework/components/Controls';
import { ICON } from "../../../framework/components/form/icons/Icons";
import "./TecladoNumerico.css";

const numbers = [
  { id: "NUMBER", value: "7" },
  { id: "NUMBER", value: "8" },
  { id: "NUMBER", value: "9" },
  { id: "NUMBER", value: "4" },
  { id: "NUMBER", value: "5" },
  { id: "NUMBER", value: "6" },
  { id: "NUMBER", value: "1" },
  { id: "NUMBER", value: "2" },
  { id: "NUMBER", value: "3" },
  { id: "NUMBER", value: "0" },
]

export default function TecladoNumerico ({ 
  openModalTecladoNumerico: openModal, 
  setOpenModalTecladoNumerico: setOpenModal,
  type = "number",
  formNumeric,
  setFormNumeric,
  nameInputNumeric,
  setNameInputNumeric,
  handleClickEnter
}) {
  const [enteredNumber, setEnteredNumber] = useState();
  const [isInitial, setIsInitial] = useState(false);

  const actionTeclas = (value, number) => {
    if (value === "NUMBER") {
      if (type === "number") {
        let numeroEntero = isInitial ? "" : parseInt(enteredNumber) || ""
        setEnteredNumber(numeroEntero.toString() + number)
        setIsInitial(false)
      }

      if (type === "decimal") {
        const unirTodosNumeros = enteredNumber.split(".").join("") + number;
        let separarNumerosBeforePoint = unirTodosNumeros.split("")
  
        if (separarNumerosBeforePoint[0] === "0") {
          separarNumerosBeforePoint = separarNumerosBeforePoint.slice(1, unirTodosNumeros.split("").length - 2).join("")
        } else {
          separarNumerosBeforePoint = separarNumerosBeforePoint.slice(0, unirTodosNumeros.split("").length - 2).join("")
        }
  
        let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(unirTodosNumeros.split("").length - 2, unirTodosNumeros.split("").length).join("")
        let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint;
  
        setEnteredNumber(numeroFinal)
        setIsInitial(false)
      }
    }
  }

  const handleDelete = () => {
    if (type === "number") {
      const arrNumbers = enteredNumber.toString().split("");
      arrNumbers.splice(-1, 1)
      setEnteredNumber(arrNumbers.join("") || "0")
    }

    if (type === "decimal") {
      const unirTodosNumeros = enteredNumber.split(".").join("");
      let longTotal = unirTodosNumeros.split("").length;
      let separarNumerosBeforePoint = unirTodosNumeros.split("").slice(0, longTotal - 3).join("") || "0"
  
      let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(longTotal - 3, longTotal)
      separarNumerosAfterPoint.pop()
      let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint.join("");
      
      setEnteredNumber(numeroFinal)
    }
  }

  const handleClickOperation = (value) => {
    if (type === "number") {
      if (parseInt(enteredNumber) === 0 && value === -1) return; 
      setEnteredNumber((parseInt(enteredNumber) + value))
    }

    if (type === "decimal") {
      if (parseInt(enteredNumber) === 0 && value === -1) return; 
      setEnteredNumber((parseFloat(enteredNumber) + value).toFixed(2))
    }
    
  }

  const closeModal = () => {
    setOpenModal(false)
    setNameInputNumeric(false)
    if (type === "number") {
      setEnteredNumber("0")
    }

    if (type === "decimal") {
      setEnteredNumber("0.00")
    }
  }

  const handleEnter = () => {
    setOpenModal(false)
    setNameInputNumeric(false)
    setFormNumeric({ ...formNumeric, [nameInputNumeric]: enteredNumber })
    handleClickEnter && handleClickEnter(enteredNumber)
  }

  useEffect(() => {
    if (type === "number") {
      setEnteredNumber("0")
    }

    if (type === "decimal") {
      setEnteredNumber("0.00")
    }
  }, [])

  useEffect(() => {
    setEnteredNumber(formNumeric[nameInputNumeric])
    setIsInitial(true)
  }, [nameInputNumeric])

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={closeModal}
      maxWidth="xs"
      title={"Ingresa Cantidad"}
    >
      <div className='tecladoNumerico'>
        <div className="teclado__cantidad">
          <div className="tecladoNumerico__button" onClick={() => handleClickOperation(-1)}>{ICON.MINUS}</div>
          <div className='tecladoNumerico__cantidad-ingresada'>{enteredNumber}</div>
          <div className="tecladoNumerico__button" onClick={() => handleClickOperation(1)}>{ICON.ADD}</div>
        </div>

        <div className="teclado__delete tecladoNumerico__button" onClick={handleDelete}><span>{ICON.BACKSPACE}</span></div>
        
        <div className="teclado__numeros">
          { numbers && 
            numbers.map(el => 
            <div key={`number_${el.value}`} onClick={() => actionTeclas(el.id, el.value)} className="tecladoNumerico__button" >
              {el.value}
            </div>
          )}
        </div>

        <div className="teclado__enter tecladoNumerico__button" onClick={handleEnter}>
          <span>ENTER </span>
          <span>{ICON.ENTER}</span>
        </div>
      </div>
    </Controls.ModalComponent>
  )
}
