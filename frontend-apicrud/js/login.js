//variables globales de folmulario de login
const d = document;
userInput = document.querySelector("#usuarioForm");
passInput = document.querySelector("#contraForm");
btnLogin = document.querySelector(".btnLogin");

//evento al boton del formulario
btnLogin.addEventListener("click", () => {
    //   alert("escribo:" + userInput.value);
    let dataForm = getData();
    sendData(dataForm);
});

//funcion para validar el formulario
//obtener datos del formulario
let getData = () => {
    let user;
    if (userInput.value && passInput.value) {
        //validar que los campos no esten vacios
        user = {
            usuario: userInput.value,
            contrasena: passInput.value
        };
        passInput.value = "";
        userInput.value = "";
    }
    else {
        alert("Por favor, completa todos los campos.");
        passInput.value = "";
        userInput.value = "";
    }
    console.log(user);
    return user;
};

//funcion para recibir los datos y realizar la peticion
let sendData = async (data) => {
    let url = "http://localhost/backend-apiCrud/login";
    try {
        let respuesta = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
        if (respuesta.status === 401) {
            alert("El usuario y/o la contraseña son incorrectos");
        } else {
            let userLogin = await respuesta.json();
            alert(`Bienvenido: ${userLogin.nombre}`);
            //guardar datos del localstorage
            localStorage.setItem("userLogin", JSON.stringify(userLogin));
            location.href = "./index.html";
        }
    } catch (error) {
        console.error(error);
    }

};