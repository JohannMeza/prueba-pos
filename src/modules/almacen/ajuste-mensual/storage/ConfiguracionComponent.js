import { useState } from 'react';

export const ConfiguracionComponent = ( data ) => {

    let disabled = {
        ID_TIENDA: (data.ID_ORDEN_AJUSTE_MENSUAL == "" ? false : true),
        ID_TIENDA_AREA_ALMACEN: (data.ID_ORDEN_AJUSTE_MENSUAL == "" ? false : true),
        FECHA_PROCESADO: true,
        // ID_TIPO_PRODUCTO: (data.ID_ESTADO == 2 || data.ID_ESTADO == 3 || data.ID_ESTADO == 4 || data.ID_ESTADO == 5 ? true : false),
        // ID_FAMILIA: (data.ID_ESTADO == 2 || data.ID_ESTADO == 3 || data.ID_ESTADO == 4 || data.ID_ESTADO == 5 ? true : false),
        // ID_SUB_FAMILIA: (data.ID_ESTADO == 2 || data.ID_ESTADO == 3 || data.ID_ESTADO == 4 || data.ID_ESTADO == 5 ? true : false),
        // PRODUCTO: (data.ID_ESTADO == 2 || data.ID_ESTADO == 3 || data.ID_ESTADO == 4 || data.ID_ESTADO == 5 ? true : false),
        // BTN_BORRAR_SELECCION: (data.ID_ESTADO == 2 || data.ID_ESTADO == 3 || data.ID_ESTADO == 4 || data.ID_ESTADO == 5 ? true : false),
        // BTN_FILTRAR: (data.ID_ESTADO == 2 || data.ID_ESTADO == 3 || data.ID_ESTADO == 4 || data.ID_ESTADO == 5 ? true : false),
        STOCK_FINAL: (data.ID_ESTADO == 2 || data.ID_ESTADO == 3 || data.ID_ESTADO == 4 || data.ID_ESTADO == 5 ? true : false),
        BTN_GUARDAR: (data.ID_ESTADO == 0 ? true : false),
        BTN_PROCESAR: (data.ID_ESTADO == 0 ? true : false),
        BTN_ANULAR: true
    }

    return [ disabled ];
}