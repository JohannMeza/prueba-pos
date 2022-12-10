import React, { useState, useEffect } from 'react';
import Controls from '../../../framework/components/Controls';
import { Stack, Typography } from "@mui/material";
import TextField from '@material-ui/core/TextField';
import MenuItem from '@material-ui/core/MenuItem';
import { ICON } from "../../../framework/components/form/icons/Icons";
import GroupIcon from '@mui/icons-material/Group';
import "./tecladoNumericoClientes.css";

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

export default function TecladoNumericoClientes ({ 
  openModalTecladoNumerico: openModal, 
  setOpenModalTecladoNumerico: setOpenModal,
  type = "number",
  formNumeric,
  setFormNumeric,
  nameInputNumeric,
  setNameInputNumeric,
}) {
  const [enteredNumber, setEnteredNumber] = useState();
  const [canal, setCanal] = useState();

  const actionTeclas = (value, number) => {
    if (value === "NUMBER") {
      if (type === "number") {
        let numeroEntero = parseInt(enteredNumber) || ""
        setEnteredNumber(numeroEntero.toString() + number)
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
  }

  const currencies = [
    {
      value: 'USD',
      label: '$',
    },
    {
      value: 'EUR',
      label: '€',
    },
    {
      value: 'BTC',
      label: '฿',
    },
    {
      value: 'JPY',
      label: '¥',
    },
  ];

  const handleChange = ({target}) => {
    setCanal(target.value);
  };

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
  }, [nameInputNumeric])

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={closeModal}
      maxWidth="xs"
      addClass={"tecladoTitle"}
      title={"Elegiste la mesa 000"}
    >
      <section className='tecladoCanal'>
        <h4 className='tecladoCanal__subTitle'>Selecciona Canal de Venta</h4>
        <Controls.SelectComponent label="Selecione" list={currencies} onChange={handleChange} value={canal} />
        <Stack
          direction="row"
          justifyContent="space-between"
          style={{ width: '50%', margin: '15px auto 5px auto' }}
        >
          <GroupIcon style={{ color: '#00497E' }} />
          <Typography style={{ color: '#00497E' }}>¿Cuantos Clientes Son?</Typography>
        </Stack>
      </section>
      
      <div className='tecladoNumericoCliente'>
        <div className="teclado__cantidad">
          <div className="tecladoNumericoCliente__button" onClick={() => handleClickOperation(-1)}>{ICON.MINUS}</div>
          <div className='tecladoNumericoCliente__cantidad-ingresada'>{enteredNumber}</div>
          <div className="tecladoNumericoCliente__button" onClick={() => handleClickOperation(1)}>{ICON.ADD}</div>
        </div>

        <div className="teclado__delete tecladoNumericoCliente__button" onClick={handleDelete}><span>{ICON.BACKSPACE}</span></div>
        
        <div className="teclado__numeros">
          { numbers && 
            numbers.map(el => 
            <div key={`number_${el.value}`} onClick={() => actionTeclas(el.id, el.value)} className="tecladoNumericoCliente__button" >
              {el.value}
            </div>
          )}
        </div>

        <div className="teclado__enter tecladoNumericoCliente__button" onClick={handleEnter}>
          <span>ENTER </span>
          <span>{ICON.ENTER}</span>
        </div>
      </div>
    </Controls.ModalComponent>
  )
}
