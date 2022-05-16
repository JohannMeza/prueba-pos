import { useState } from 'react';

export const ConfiguracionComponent = ( data ) => {

    // 1	Guardado
    // 2	Generado
    // 3	Procesado
    // 4	Anulado
    // 5	Eliminado
    // 6	Extorno

    let disabled = {
        ID_TIENDA: (data?.PRODUCTOS?.length == 0 ? false : true),
        FECHA_PROCESADO: (data.ID_ESTADO == 1 || data.ID_ESTADO == 2 ? false : true),
        ID_TIENDA_AREA_ALMACEN: (data?.PRODUCTOS?.length == 0 ? false : true),
        ID_MOTIVO_SALIDA: (data.ID_ESTADO == 0 || data.ID_ESTADO == 1 || data.ID_ESTADO == 2 ? false : true),
        BTN_GUARDAR: (data.ID_ESTADO == 0 || data.ID_ESTADO == 1 ? true: false),
        BTN_GENERAR: (data.ID_ESTADO == 0 || data.ID_ESTADO == 1 ? true: false),
        BTN_GENERAR_EDIT: (data.ID_ESTADO == 2 ? true: false),
        BTN_PROCESAR: (data.ID_ESTADO == 2 ? true: false),
        BTN_ELIMINAR: (data.ID_ESTADO == 1 || data.ID_ESTADO == 2 ? true: false),
        BTN_ANULAR: (data.ID_ESTADO == 3 ? true: false),
        // PRODUCTOS: (data.ID_ESTADO == 2 ? true : data.ID_ESTADO == 3 ? true : data.ID_ESTADO == 4 ? true : data.ID_ESTADO == 5 ? true : false),
        // BTN_BORRAR_SELECCION: (data.ID_ESTADO == 2 ? true : data.ID_ESTADO == 3 ? true : data.ID_ESTADO == 4 ? true : data.ID_ESTADO == 5 ? true : false),
        // BTN_FILTRAR: (data.ID_ESTADO == 2 ? true : data.ID_ESTADO == 3 ? true : data.ID_ESTADO == 4 ? true : data.ID_ESTADO == 5 ? true : false),        
    }

    return [ disabled ];
}