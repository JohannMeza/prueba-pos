import iziToast from 'izitoast';
import 'izitoast-react/dist/iziToast.css';

export const MessageUtil = (type, title, message) => {
    // Swal.fire({
    //     title,
    //     text: msg,
    //     icon: type,
    //     showConfirmButton: false,
    //     timer: 1500
    //   })

    iziToast[type]({
        title,
        message,
        timeout: 5000,
        // overlay: true,
        position: 'bottomRight', // bottomRight, bottomLeft, topRight, topLeft, topCenter, bottomCenter
        progressBar: false
    });
}
