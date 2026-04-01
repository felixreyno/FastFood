const productos = [
    { nombre: "Papas Fritas", precio: 5000 },
    { nombre: "Pancho", precio: 6000 },
    { nombre: "Empanada", precio: 2500 },
    { nombre: "Hamburguesa", precio: 10000 },
    { nombre: "Pizza", precio: 8000 }
]

function calcularTotal(opcion, cantidad) {
    let productoElegido = productos[opcion - 1]
    let precio = productoElegido.precio
    let total = precio * cantidad
    return total
}

let boton = document.getElementById("comprar")

boton.addEventListener("click", function () {

    let opcion = Number(document.getElementById("producto").value)
    let cantidad = Number(document.getElementById("cantidad").value)

    if (cantidad <= 0 || isNaN(cantidad)) {
        document.getElementById("resultado").innerText = "Ingrese una cantidad válida"
        return
    }

    let nombreProducto = productos[opcion - 1].nombre
    let total = calcularTotal(opcion, cantidad)

    document.getElementById("resultado").innerText =
        "Compraste " + cantidad + " " + nombreProducto + " | Total: $" + total

    let compra = {
        producto: nombreProducto,
        cantidad: cantidad,
        total: total
    }

    localStorage.setItem("ultimaCompra", JSON.stringify(compra))

    console.log("Compra guardada:", compra)
})