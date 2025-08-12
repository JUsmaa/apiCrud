//varaibles globales
let iconCart = document.querySelector(".carrito");
let iconCount = document.querySelector(".contar-pro");
let btnProducts = document.querySelectorAll(".btn-product");
let contentProducts = document.querySelector(".content-pro");
let listCart = document.querySelector(".list-cart tbody");
let con = 1;
//evento al navegar para cargar los productos
window.addEventListener("DOMContentLoaded", () => {
    getProductData();
});

//funcion para obtener la info del producto
let getInfoProduct = (id) => {
    let product = [];
    let productPrevius = JSON.parse(localStorage.getItem("productos"));
    if (productPrevius != null) {
        product = Object.values(productPrevius);
    }
   // console.log(product[id]);
   //llamar addProCart
    addProCart(product[id]);
    iconCount.textContent = con;
    con++;
};
//funcion para llevar el producto al carrito
let addProCart = (prod) => {
    let row = document.createElement("tr");
    row.innerHTML = `
        <td>${con}</td>
        <td><img src="${prod.imagen}" width="70px"></td>
        <td>$${prod.nombre}</td>
        <td>$${prod.precio}</td>
        <td> 
        <button onclick="deleteCart(${con});" type="button" class="btn btn-danger">❌</button>
        </td>

    `;
    listCart.appendChild(row);
}

//funcion para traer los datos de la base de datos a la tienda
let getProductData = async () => {
    let url = "http://localhost/backend-apiCrud/productos";
    try {
        let respuesta = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            },
        });
        if (respuesta.status === 204) {
            console.log("No hay datos en la BD");
        } else {
            let tableData = await respuesta.json();
            console.log(tableData);
            //agregar los datos a local storage
            localStorage.setItem("productos", JSON.stringify(tableData));
            //agregar los datos a la tabla
            tableData.forEach((dato, i) => {

                contentProducts.innerHTML += `
                <div class="col-md-3 py-3 py-md-0">
            <div class="card">
            <img src="${dato.imagen}" alt="">
                 <div class="card-body">
                <h3>${dato.nombre}</h3>
                 <p>${dato.descripcion}</p>
                <h5>$${dato.precio} 
                <span class="btn-product" onclick="getInfoProduct(${i})"><i class="fa-solid fa-basket-shopping"></i></span>
                </h5>
              </div>
              </div>
            </div>
                `;

            });
        }
    } catch (error) {
        console.error(error);
    }

}