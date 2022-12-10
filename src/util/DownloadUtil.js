import { FileUtil } from './FileUtil';
import { NotificationUtil } from "./NotificationUtil";

export class DownloadUtil {

    static async donwloadPost(url, reqParams, fileName){
        const response = await fetch(url, {
            method: "POST", 
            body: JSON.stringify(reqParams), 
            headers: { 
                "Content-type": "application/json; charset=UTF-8"
            } 
        })
        .catch(err=>{
            console.error(`Error descargando ${fileName} => ${err}`);
        });
        console.log(response);
        if (response?.ok) {
            const data = await response.blob();
            return FileUtil.saveBlob(fileName, data);
        }
        let err = `Error descargando ${fileName}`;
        try {
            const respError = await response.json();
            err = respError?.message || err;
            console.error(err);
        } catch (error) {
            console.error(response);
        }
        NotificationUtil.error(err);
    }

    static async donwloadGet(url, fileName){
        const response = await fetch(url, {
            method: "GET"
        })
        .catch(err=>{
            console.error(`Error descargando ${fileName} => ${err}`);
        });
        if (response?.ok) {
            const data = await response.blob();
            console.log(data);
            return FileUtil.saveBlob(fileName, data);
        }
        let err = `Error descargando ${fileName}`;
        NotificationUtil.error(err);
        console.error(response);
    }

    static async getBase64(url, fileName){

        let response = await fetch(url, { method: "GET" }).catch(err=>{ console.error(`Error descargando ${fileName} => ${err}`); });

        if (response?.ok) {
            const data = await response.blob();

            let obj_base = {
                base_64: '',
                url,
                type_file: data.type
            }

            return obj_base;
        }
    }

    static async donwloadBlob(url, reqParams, fileName){
        const response = await fetch(url, {
            method: "POST", 
            body: JSON.stringify(reqParams), 
            headers: { 
                "Content-type": "application/json; charset=UTF-8"
            } 
        })
        .catch(err=>{
            console.error(`Error descargando ${fileName} => ${err}`);
        });

        if (response?.ok) {
            const data = await response.blob();
            let obj_base = {
                blob: data,
                type_file: data.type
            }

            return obj_base;
        }
    }

    static async donwloadGet2(url, fileName){
        FileUtil.saveUrl(url, fileName);
    }

    static downloadBase64(resp){
        const link = document.createElement('a');
        link.href = resp?.mime + resp?.base64;
        link.download = resp?.fileName;
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
    }

}
