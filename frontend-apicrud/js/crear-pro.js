//variables globales del formulario
const d = document;
let nameInput = d.querySelector('#productos-select');
let priceInput = d.querySelector('#precio-pro');
let stockInput = d.querySelector('#stock-pro');
let descripcionInput = d.querySelector('#des-pro');
let imagen = d.querySelector('#imagen-pro');
let btnCreate = d.querySelector('.btn-create');
let productUpdate;
let nameUser = d.querySelector("#nombre-usuario");
let btnLogout = d.querySelector("#btnLogout");



// función para poner el nombre del usuario
let getUser = () => {
    let user = JSON.parse(localStorage.getItem("userLogin"))
    nameUser.textContent = user.nombre;
};

//evento para boton de logout
btnLogout.addEventListener("click", () => {
    localStorage.removeItem("userLogin");
    location.href = "./login.html";
});

//agregar un evento al boton del formulario
btnCreate.addEventListener('click', () => {
    //alert('Producto creado: ' + nameInput.value);
   let dataProduct = getDataProduct();
   sendDataProduct(dataProduct);
   location.href = "./listado-pro.html";
});


//evento al navegador para comprobar si recargo la pagina
d.addEventListener("DOMContentLoaded", () => {
    getUser();
    productUpdate = JSON.parse(localStorage.getItem("productEdit"));
    if(productUpdate != null){
        updateDataProducto();
        
    }
});

//funcion para validar el formulario
//obtener los datos del formulario
let getDataProduct = () => {
    let product;
    if (nameInput.value && priceInput.value && stockInput.value && descripcionInput.value && imagen.src) {
        //validar que los campos no esten vacios
        product = {
            nombre: nameInput.value,
            descripcion: descripcionInput.value,
            precio: priceInput.value,
            stock: stockInput.value,
            imagen: imagen.src
        };
        priceInput.value = "";
        stockInput.value = "";
        descripcionInput.value = "";
        imagen.src = "https://m.media-amazon.com/images/I/61XV8PihCwL._SY250_.jpg";
        console.log(product);
    }
    else {
        alert("Por favor, completa todos los campos.");
    }

    return product;
};


let sendDataProduct = async (data) => {
    let url = "http://localhost/backend-apiCrud/productos";
    try {
        let respuesta = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
        if (respuesta.status === 406) {
            alert("Los datos enviados no son adecuados");
        } else {
            let mensaje = await respuesta.json();
            alert(mensaje.message)
            location.href = "./listado-pro.html";
        }
    } catch (error) {
        console.error(error);
    }

};

//funcion para editar el producto
let updateDataProducto = ()=>{
    nameInput.value = productUpdate.nombre;
    descripcionInput.value = productUpdate.descripcion;
    priceInput.value = productUpdate.precio;
    stockInput.value = productUpdate.stock;
    imagen.src = productUpdate.imagen;
    let product;
    //alternar el boton de crear y editar
    let btnEdit = d.querySelector('.btn-update');
    btnCreate.classList.toggle('d-none');
    btnEdit.classList.toggle('d-none');
    //evento para el boton editar
        btnEdit.addEventListener('click', ()=>{
            alert('Producto editado: ' + nameInput.value);
            product = {
            id: productUpdate.id,
            nombre: nameInput.value,
            descripcion: descripcionInput.value,
            precio: priceInput.value,
            stock: stockInput.value,
            imagen: imagen.src
        };
           localStorage.removeItem("productEdit");
           //pasar los datos del producto a la funcion
           sendUpdateProduct(product);

        });
        
    }
    //funcion para pasar la peticion de edicion
    let sendUpdateProduct = async (pro) => {
        let url = "http://localhost/backend-apiCrud/productos";
    try {
        let respuesta = await fetch(url, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(pro)
        });
        if (respuesta.status === 406) {
            alert("Los datos enviados no son adecuados");
        } else {
            let mensaje = await respuesta.json();
            alert(mensaje.message)
            location.href = "./listado-pro.html";
        }
    } catch (error) {
        console.error(error);
    }
    }