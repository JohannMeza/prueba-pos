import React, { useState, useEffect } from "react";
import { ICON } from "../../../framework/components/form/icons/Icons";
import "./TecladoAlfanumerico.css";

const letters = [
  {
    id: "LETRA",
    valueMinus: "q",
    valueMayus: "Q",
    colSpanStart: 1,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "w",
    valueMayus: "W",
    colSpanStart: 2,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "e",
    valueMayus: "E",
    colSpanStart: 3,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "r",
    valueMayus: "R",
    colSpanStart: 4,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "t",
    valueMayus: "T",
    colSpanStart: 5,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "y",
    valueMayus: "Y",
    colSpanStart: 6,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "u",
    valueMayus: "U",
    colSpanStart: 7,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "i",
    valueMayus: "I",
    colSpanStart: 8,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "o",
    valueMayus: "O",
    colSpanStart: 9,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "p",
    valueMayus: "P",
    colSpanStart: 10,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "BORRAR",
    txt: "BORRAR",
    colSpanStart: 11,
    colSpanEnd: 2,
    rowSpanStart: 1,
    rowSpanEnd: 1,
    icon: ICON.BACKSPACE,
  },
  {
    id: "LETRA",
    valueMinus: "7",
    valueMayus: "7",
    colSpanStart: 13,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "8",
    valueMayus: "8",
    colSpanStart: 14,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "9",
    valueMayus: "9",
    colSpanStart: 15,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },

  {
    id: "LETRA",
    valueMinus: "a",
    valueMayus: "A",
    colSpanStart: 1,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "s",
    valueMayus: "S",
    colSpanStart: 2,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "d",
    valueMayus: "D",
    colSpanStart: 3,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "f",
    valueMayus: "F",
    colSpanStart: 4,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "g",
    valueMayus: "G",
    colSpanStart: 5,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "h",
    valueMayus: "H",
    colSpanStart: 6,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "j",
    valueMayus: "J",
    colSpanStart: 7,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "k",
    valueMayus: "K",
    colSpanStart: 8,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "l",
    valueMayus: "L",
    colSpanStart: 9,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "ñ",
    valueMayus: "Ñ",
    colSpanStart: 10,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "4",
    valueMayus: "4",
    colSpanStart: 13,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "5",
    valueMayus: "5",
    colSpanStart: 14,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "6",
    valueMayus: "6",
    colSpanStart: 15,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },

  {
    id: "BLOCK MAYUS",
    txt: "BLOCK MAYUS",
    colSpanStart: 1,
    colSpanEnd: 2,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "z",
    valueMayus: "Z",
    colSpanStart: 3,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "x",
    valueMayus: "X",
    colSpanStart: 4,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "c",
    valueMayus: "C",
    colSpanStart: 5,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "v",
    valueMayus: "V",
    colSpanStart: 6,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "b",
    valueMayus: "B",
    colSpanStart: 7,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "n",
    valueMayus: "N",
    colSpanStart: 8,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "m",
    valueMayus: "M",
    colSpanStart: 9,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "KEY_UP",
    colSpanStart: 10,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
    icon: ICON.KEY_UP,
  },
  {
    id: "LETRA",
    valueMinus: "1",
    valueMayus: "1",
    colSpanStart: 13,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "2",
    valueMayus: "2",
    colSpanStart: 14,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: "3",
    valueMayus: "3",
    colSpanStart: 15,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },

  {
    id: "OCULTAR",
    txt: "OCULTAR",
    colSpanStart: 1,
    colSpanEnd: 2,
    rowSpanStart: 1,
    rowSpanEnd: 1,
    icon: ICON.KEYBOARD,
    color: "#00497E",
  },
  {
    id: "LETRA",
    txt: "ESPACIO",
    valueMinus: " ",
    valueMayus: " ",
    colSpanStart: 3,
    colSpanEnd: 5,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: ",",
    valueMayus: ",",
    colSpanStart: 8,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "KEY_LEFT",
    colSpanStart: 9,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
    icon: ICON.KEY_LEFT,
  },
  {
    id: "KEY_DOWN",
    colSpanStart: 10,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
    icon: ICON.KEY_DOWN,
  },
  {
    id: "KEY_RIGHT",
    colSpanStart: 11,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
    icon: ICON.KEY_RIGHT,
  },
  {
    id: "LETRA",
    valueMinus: "0",
    valueMayus: "0",
    colSpanStart: 13,
    colSpanEnd: 2,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
  {
    id: "LETRA",
    valueMinus: ".",
    valueMayus: ".",
    colSpanStart: 15,
    colSpanEnd: 1,
    rowSpanStart: 1,
    rowSpanEnd: 1,
  },
];

export default function TecladoAlfanumerico({
  float = false,
  nameInputFocus,
  setNameInputFocus,
  form,
  setForm,
  nameElementsScroll,
  tableOverflow,
  dataElementSelect,
  setDataElementSelect,
  validate,

}) {
  const [isBlockMayus, setIsBlockMayus] = useState(true);
  const [show, setShow] = useState(true);
  const [write, setWrite] = useState("");
  const [positionInitial, setPositionInitial] = useState(0);
  const [scrollInitial, setScrollInitial] = useState(0);
  const [stateInitial, setStateInitial] = useState(true); // este estado sirve cuando se renderice por primera vez el teclado
  const selectorElementos = nameElementsScroll;

  const [positionInitialCharacter, setPositionInitialCharacter] = useState(0);

  const handleShowTeclado = () => {
    show ? setShow(false) : setShow(true);
  };

  function camelCase(str) {
    return str
        .replace(/\s(.)/g, function(a) {
            return a.toUpperCase();
        })
        .replace(/\s/g, '')
        .replace(/^(.)/, function(b) {
            return b.toLowerCase();
        });
}

  const handleMoveElements = () => {
    if ((document.querySelectorAll(nameElementsScroll).length === 0)) 
      return setDataElementSelect && setDataElementSelect(null);
    
    const heightElement = document.querySelectorAll(nameElementsScroll)[positionInitial].scrollHeight
      
    if (document.querySelector(`${selectorElementos}.elementSelect`)) 
      document.querySelector(`${selectorElementos}.elementSelect`).classList.remove("elementSelect");
    

    document.querySelectorAll(selectorElementos)[positionInitial].classList.add("elementSelect")

    let stringDataset = nameElementsScroll.substring(1, nameElementsScroll.length - 1).split("-");
    stringDataset.shift()
    let nameDataSet = camelCase(stringDataset.join(" ")).split(" ").join("");
    let data = document.querySelector(`${selectorElementos}.elementSelect`).dataset[nameDataSet];
    setDataElementSelect(JSON.parse(data))

    if (document.querySelector(`${selectorElementos}.card-azul`)) {
      document.querySelector(`${selectorElementos}.card-azul`).classList.remove("card-azul")
    }

    setScrollInitial(positionInitial * heightElement);
    tableOverflow.current.scrollTop = scrollInitial;
  };

  const handleBarraCharacter = () => {
    const arrLetrasLeft = Array.from(write.split(""), (el) => el);
    const arrLetrasRight = arrLetrasLeft;
    const arrLeftLetras = arrLetrasLeft.slice(0, positionInitialCharacter);
    const arrRigthLetras = arrLetrasRight.slice(
      positionInitialCharacter,
      write.length
    );

    if (nameInputFocus.index === null) {
      setForm({
        ...form,
        [nameInputFocus.input]: arrLeftLetras.join("") + arrRigthLetras.join(""),
      });
    } else {
      let name = form[nameInputFocus.list][nameInputFocus.index];
      let text = arrLeftLetras.join("") + arrRigthLetras.join("");
      setForm({
        ...form,
        [name]: {
          ...name,
          [nameInputFocus.input]: text
        }
      });

      // form[nameInputFocus.list][nameInputFocus.index][nameInputFocus.input] = arrLeftLetras.join("") + arrRigthLetras.join("");
    }
    // setCharacter(arrLeftLetras.join("") + "❚" + arrRigthLetras.join(""))
  };

  const actualizarPosicion = () => {
    if (write.length !== 0) {
      if (positionInitialCharacter + 1 === write.length) {
        setPositionInitialCharacter(write.length);
      } else {
        setPositionInitialCharacter(positionInitialCharacter + 1);
      }
    } else {
      setPositionInitialCharacter(write.length);
    }
  };

  const actionTeclas = (value, letra) => {
    let letraEnd = stateInitial
      ? (nameInputFocus.index === null)
        ? form[nameInputFocus.input].length 
        : form[nameInputFocus.list][nameInputFocus.index][nameInputFocus.input].length 
      : positionInitialCharacter;

    if (stateInitial) {
      setPositionInitialCharacter(nameInputFocus.index === null 
        ? form[nameInputFocus.input].length 
        : form[nameInputFocus.list][nameInputFocus.index][nameInputFocus.input].length)
    } else {
      setPositionInitialCharacter(positionInitialCharacter);
    }

    if (value === "BLOCK MAYUS") {
      isBlockMayus ? setIsBlockMayus(false) : setIsBlockMayus(true);
    }
    if (value === "OCULTAR") {
      handleShowTeclado();
    }
    if (value === "ESPACIO") {
      setWrite(write + letra);
    }
    if (value === "BORRAR") {
      const arrLetrasLeft = Array.from(write.split(""), (el) => el);
      const arrLetrasRight = arrLetrasLeft;

      const arrLeftLetras = arrLetrasLeft.slice(0, letraEnd);
      arrLeftLetras.splice(-1, 1);

      const arrRigthLetras = arrLetrasRight.slice(letraEnd, write.length);
      const text = arrLeftLetras.join("") + arrRigthLetras.join("");
      setWrite(text);
      setPositionInitialCharacter(letraEnd < 1 ? 0 : letraEnd - 2);
    }
    if (value === "KEY_UP") {
      if (!tableOverflow || !nameElementsScroll) return;
      positionInitial === 0
        ? setPositionInitial(0)
        : setPositionInitial(positionInitial - 1);
    }
    if (value === "KEY_DOWN") {
      if (!tableOverflow || !nameElementsScroll) return;
      const longTotal = document.querySelectorAll(selectorElementos).length - 1;
      positionInitial < longTotal
        ? setPositionInitial(positionInitial + 1)
        : setPositionInitial(longTotal);
    }

    if (value === "KEY_LEFT") {
      letraEnd <= 0
        ? setPositionInitialCharacter(0)
        : setPositionInitialCharacter(letraEnd - 1);
    }
    if (value === "KEY_RIGHT") {
      letraEnd < write.length - 1 && letraEnd >= 0
        ? setPositionInitialCharacter(letraEnd + 1)
        : setPositionInitialCharacter(write.length);
    }
    if (value === "LETRA") {
      // setPositionInitialCharacter(positionInitialCharacter || write.length)
      const arrLetrasLeft = Array.from(write.split(""), (el) => el);
      const arrLetrasRight = arrLetrasLeft;
      const arrLeftLetras = arrLetrasLeft.slice(0, letraEnd);
      const arrRigthLetras = arrLetrasRight.slice(letraEnd, write.length);
      setWrite(arrLeftLetras.join("") + letra + arrRigthLetras.join(""));
    }

    setStateInitial(false);
  };

  const handleCloseTeclado = () => {
    setNameInputFocus(null);
  };

  useEffect(() => {
    setWrite(nameInputFocus.index === null 
      ? form[nameInputFocus.input] || ""
      : form[nameInputFocus.list][nameInputFocus.index][nameInputFocus.input])
      
    setPositionInitialCharacter(nameInputFocus.index === null 
      ? form[nameInputFocus.input].length 
      : form[nameInputFocus.list][nameInputFocus.index][nameInputFocus.input].length || 0);

  }, [nameInputFocus]);


  // DESMONTAJE
  useEffect(() => {
    return () => handleMoveElements();
  }, [nameInputFocus])

  useEffect(() => {
    handleBarraCharacter();
  }, [positionInitialCharacter]);

  useEffect(() => {
    if (nameInputFocus.index === null) {
      setForm({
        ...form,
        [nameInputFocus.input]: write,
      });
    } else {
      form[nameInputFocus.list][nameInputFocus.index][nameInputFocus.input] = write
    }
    actualizarPosicion();
  }, [setForm, write]);

  useEffect(() => {
    if (validate) {
      validate()
    }
  }, [form])

  useEffect(() => {
    if (!tableOverflow || !nameElementsScroll) return;
    handleMoveElements();
  }, [positionInitial, scrollInitial]);

  return (
    <div className={float ? "contentTeclado teclado-float" : "contentTeclado"}>
      <div
        className="tecladoVirtual"
        style={{ display: show ? "grid" : "none" }}
      >
        {letters.length > 0 &&
          letters.map((el, index) => (
            <div
              key={index}
              onClick={() =>
                actionTeclas(
                  el.id,
                  isBlockMayus ? el.valueMinus : el.valueMayus
                )
              }
              style={{
                gridColumn: `${el.colSpanStart} / ${el.colSpanEnd} span`,
                backgroundColor: `${el.color || "#fff"}`,
                color: `${el.color && "#fff"}`,
              }}
            >
              {el.icon && el.icon}
              {el.txt ? el.txt : isBlockMayus ? el.valueMinus : el.valueMayus}
            </div>
          ))}
        { float && (
          <div className="closeButtonTeclado" onClick={handleCloseTeclado}>
            {ICON.CLOSE}
            CERRAR
          </div>
        )}
      </div>

      <div
        className="showButtonTeclado"
        style={{ display: show ? "none" : "flex" }}
        onClick={() => handleShowTeclado()}
      >
        {ICON.KEYBOARD}
        MOSTRAR
      </div>
    </div>
  );
}
