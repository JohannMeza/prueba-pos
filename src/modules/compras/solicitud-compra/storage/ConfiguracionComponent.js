import { useState } from 'react';

export const ConfiguracionComponent = ( data ) => {

    // 1	Guardado
    // 2	Generado
    // 3	Procesado
    // 4	Anulado
    // 5	Eliminado

    let disabled = {
        ID_TIENDA: (data?.SOLICITUD_COMPRA_DETALLE?.length == 0 || data.ID_ESTADO == 4 || data.ID_ESTADO == 5) ? false : true,
        ID_AREA: (data?.SOLICITUD_COMPRA_DETALLE?.length == 0 || data.ID_ESTADO == 4 || data.ID_ESTADO == 5) ? false : true,
        USUARIO_ESTADO: true,
        GENERAL: (data.ID_ESTADO == 3  || data.ID_ESTADO == 4 || data.ID_ESTADO == 5) ? false : true,
        BTN_GUARDAR: (data.ID_ESTADO == 0 || data.ID_ESTADO == 1 || data.ID_ESTADO == 2 ) ? true: false,
        BTN_GENERAR: (data.ID_ESTADO == 0 || data.ID_ESTADO == 1) ? true: false,
        BTN_PROCESAR: (data.ID_ESTADO == 2) ? true: false,
        BTN_ELIMINAR: (data.ID_ESTADO == 1 || data.ID_ESTADO == 2) ? true: false,
        BTN_ANULAR: (data.ID_ESTADO == 3) ? true: false,        
    }

    return [ disabled ];
}