import { useState } from 'react';

export const ConfiguracionComponent = ( data ) => {
  
    let disabled = {
        NOMBRE_USUARIO: !data.ID_ESTADO,
        NOMBRE_USUARIO_COMPLETO : !data.ID_ESTADO,
        ID_PERFIL: !data.ID_ESTADO,
        OBSERVACION: !data.ID_ESTADO,
        PASSWORD: !data.ID_ESTADO,
        ID_TIENDA: !data.ID_ESTADO,
        ID_ESTADO: (data.ID_USUARIO == '' ? true : false),
        BTN_ANADIR: !data.ID_ESTADO,
        BTN_ELIMINAR_TIENDA: !data.ID_ESTADO,
        BTN_SHOW_PASSWORD:!data.ID_ESTADO_OLD
    }

    return [ disabled ];
}