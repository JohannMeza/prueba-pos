import React, { useState, useEffect } from 'react';
import { ICON } from "../../../../framework/components/form/icons/Icons";
import "./KeyNumeric.css";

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

export const KeyNumeric = ({ type = "number", value, onChange, onEnter }) => {  
  const [ number, setNumber ] = useState('');
  const [isInitial, setIsInitial] = useState(true);

  const actionTeclas = (id, newValue) => {
    if (id === "NUMBER") {
      if (type === "number") {
        let numeroEntero = isInitial ? "" : parseInt(number) || ""
        setNumber(numeroEntero.toString() + newValue)
        if(onChange) onChange(numeroEntero.toString() + newValue);
        setIsInitial(false)
      }

      if (type === "decimal") {
        const unirTodosNumeros = number.split(".").join("") + newValue;
        let separarNumerosBeforePoint = unirTodosNumeros.split("")
  
        if (separarNumerosBeforePoint[0] === "0") {
          separarNumerosBeforePoint = separarNumerosBeforePoint.slice(1, unirTodosNumeros.split("").length - 2).join("")
        } 
        else {
          separarNumerosBeforePoint = separarNumerosBeforePoint.slice(0, unirTodosNumeros.split("").length - 2).join("")
        }
  
        let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(unirTodosNumeros.split("").length - 2, unirTodosNumeros.split("").length).join("")
        let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint;
  
        setNumber(numeroFinal)

        if(onChange) onChange(numeroFinal);
        setIsInitial(false)
      }

      
    }
  }

  const handleDelete = () => {
    if (type === "number") {
      const arrNumbers = number.toString().split("");
      arrNumbers.splice(-1, 1)
      setNumber(arrNumbers.join("") || "0")
      onChange(arrNumbers.join("") || "0")
    }

    if (type === "decimal") {
      const unirTodosNumeros = number.split(".").join("");
      let longTotal = unirTodosNumeros.split("").length;
      let separarNumerosBeforePoint = unirTodosNumeros.split("").slice(0, longTotal - 3).join("") || "0"
  
      let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(longTotal - 3, longTotal)
      separarNumerosAfterPoint.pop()
      let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint.join("");
      
      setNumber(numeroFinal)
      onChange(numeroFinal)
    }

  }

  const handleClickOperation = (value) => {
    if (type === "number") {
      if (parseInt(number) === 0 && value === -1) return; 
      setNumber((parseInt(number) + value))
      if(onChange){
          onChange((parseInt(number) + value));
        }
    }

    if (type === "decimal") {
      if (parseInt(number) === 0 && value === -1) return; 
      setNumber((parseFloat(number) + value).toFixed(2))
      if(onChange){
        onChange((parseFloat(number) + value).toFixed(2));
      }
    }
    
  }

  const handleEnter = () => {
    if(onEnter){
      onEnter(number);
    }
    // setValue(number);
  }

  useEffect(() => {
    if (type === "number") {
      setNumber("0")
    }

    if (type === "decimal") {
      setNumber("0.00")
    }
  }, [])

  useEffect(() => {
    setNumber(value)
  }, [value])

  return (
      <div className='tecladoNumerico'>
        <div className="teclado__cantidad">
          <div className="tecladoNumerico__button" onClick={() => handleClickOperation(-1)}>{ICON.MINUS}</div>
          <div className='tecladoNumerico__cantidad-ingresada'>{number}</div>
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
          <span> ENTER </span>
          <span>{ICON.ENTER}</span>
        </div>
      </div>
  )
}
