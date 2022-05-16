import React, { useEffect, useState, memo } from 'react';
import ExportExcel from 'react-export-excel';
import Controls from '../framework/components/Controls'
import { ICON } from '../framework/components/form/icons/Icons';
import { LoadUtil } from '../framework/util/LoadUtil';
import { EnvConstants } from '../EnvConstants';

const ExcelFile = ExportExcel.ExcelFile;
const ExcelSheet = ExportExcel.ExcelSheet;
const ExcelColumn = ExportExcel.ExcelColumn;

// const ExcelUtil = memo((data) => {

//     debugger;
//     console.log(data);

//     return (
//         <>       
//         <ExcelFile filename="Excel Exportada">
//             <ExcelSheet data={data} name="Nombres">
//                 <ExcelColumn label="ID" value="ID"/>
//                 <ExcelColumn label="NOMBRE" value="NOMBRE"/>
//             </ExcelSheet>
//         </ExcelFile>
//         </>
//     );
// });



export class ExcelUtil extends React.Component{

    static DescargarExcelUtil = (data) => {
    debugger;
    console.log(data);

    return (
        <>       
        <ExcelFile filename="Excel Exportada">
            <ExcelSheet data={data} name="Nombres">
                <ExcelColumn label="ID" value="ID"/>
                <ExcelColumn label="NOMBRE" value="NOMBRE"/>
            </ExcelSheet>
        </ExcelFile>
        </>
    );

    };

}

// export default ExcelUtil;