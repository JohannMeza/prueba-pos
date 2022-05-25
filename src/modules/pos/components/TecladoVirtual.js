import React, { useState } from 'react';
import { ICON } from "../../../framework/components/form/icons/Icons";

export default function TecladoVirtual () {
  const [isBlockMayus, setIsBlockMayus] = useState(false);
  const [show, setShow] = useState(true); 
  
  const teclas = [
    { valueMinus: "q", valueMayus: "Q", colSpanStart: 1, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "w", valueMayus: "W", colSpanStart: 2, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "e", valueMayus: "E", colSpanStart: 3, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "r", valueMayus: "R", colSpanStart: 4, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "t", valueMayus: "T", colSpanStart: 5, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "y", valueMayus: "Y", colSpanStart: 6, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "u", valueMayus: "U", colSpanStart: 7, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "i", valueMayus: "I", colSpanStart: 8, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "o", valueMayus: "O", colSpanStart: 9, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { colSpanStart: 10, colSpanEnd: 2, rowSpanStart: 1, rowSpanEnd: 1, icon: ICON.BACKSPACE },
    { valueMinus: "7", valueMayus: "7", colSpanStart: 12, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "8", valueMayus: "8", colSpanStart: 13, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "9", valueMayus: "9", colSpanStart: 14, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    
    { valueMinus: "a", valueMayus: "A", colSpanStart: 1, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "s", valueMayus: "S", colSpanStart: 2, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "d", valueMayus: "D", colSpanStart: 3, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "f", valueMayus: "F", colSpanStart: 4, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "g", valueMayus: "G", colSpanStart: 5, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "h", valueMayus: "H", colSpanStart: 6, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "j", valueMayus: "J", colSpanStart: 7, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "l", valueMayus: "L", colSpanStart: 8, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "ñ", valueMayus: "Ñ", colSpanStart: 9, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "4", valueMayus: "4", colSpanStart: 12, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "5", valueMayus: "5", colSpanStart: 13, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "6", valueMayus: "6", colSpanStart: 14, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    
    { txt: "BLOCK MAYUS", colSpanStart: 1, colSpanEnd: 2, rowSpanStart: 1, rowSpanEnd: 1},
    { valueMinus: "z", valueMayus: "Z", colSpanStart: 3, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "x", valueMayus: "X", colSpanStart: 4, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "c", valueMayus: "C", colSpanStart: 5, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "v", valueMayus: "V", colSpanStart: 6, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "b", valueMayus: "B", colSpanStart: 7, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "n", valueMayus: "N", colSpanStart: 8, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "m", valueMayus: "M", colSpanStart: 9, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { colSpanStart: 10, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1, icon: ICON.KEY_UP },
    { valueMinus: "1", valueMayus: "1", colSpanStart: 12, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "2", valueMayus: "2", colSpanStart: 13, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: "3", valueMayus: "3", colSpanStart: 14, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
  
    { txt: "OCULTAR", colSpanStart: 1, colSpanEnd: 2, rowSpanStart: 1, rowSpanEnd: 1, icon: ICON.KEYBOARD, color: "#00497E"},
    { txt: "ESPACIO", valueMinus: " ", valueMayus: " ", colSpanStart: 3, colSpanEnd: 5, rowSpanStart: 1, rowSpanEnd: 1},
    { valueMinus: ",", valueMayus: ",", colSpanStart: 8, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
    { colSpanStart: 9, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1, icon: ICON.KEY_LEFT },
    { colSpanStart: 10, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1, icon: ICON.KEY_DOWN },
    { colSpanStart: 11, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1, icon: ICON.KEY_RIGHT },
    { valueMinus: "0", valueMayus: "0", colSpanStart: 12, colSpanEnd: 2, rowSpanStart: 1, rowSpanEnd: 1 },
    { valueMinus: ".", valueMayus: ".", colSpanStart: 14, colSpanEnd: 1, rowSpanStart: 1, rowSpanEnd: 1 },
  ]
  const [letras, setLetras] = useState(teclas);

  const actionTeclas = (value) => {
    if (value === "BLOCK MAYUS") {
      (isBlockMayus) ? setIsBlockMayus(false) : setIsBlockMayus(true)
    }
  }

  return (
    <div className="contentTeclado">
      <div className="tecladoVirtual">
        { letras.length > 0 && 
          letras.map((el, index) => 
            <div key={index} onClick={() => actionTeclas(el.txt)} style={{ gridColumn: `${el.colSpanStart} / ${el.colSpanEnd} span`, backgroundColor: `${el.color || "#fff"}`, color: `${el.color && "#fff"}` }}>
              { el.icon && el.icon }
              { el.txt ? el.txt : isBlockMayus ? el.valueMinus : el.valueMayus }
            </div>
          )
        }
      </div>

      <div className="showButtonTeclado" style={{ display: show ? "none" : "block" }}>
        {ICON.KEYBOARD}
        MOSTRAR
      </div>
    </div>
  )
}
