const productos = [
    { 
        id: 1,
        nombre: "Manopla Craneo Triple",
        precio: 20.00,
        imagen: "imagenes/Manopla Craneo Triple.jpeg",
        descripcion: "Categoria Manopla",
        codigo: "VOR-001",
        categoria: "mano"
    },
    { 
        id: 2,
        nombre: "Manopla Escorpión",
        precio: 30.00,
        imagen: "imagenes/Manopla Escorpión.jpeg",
        descripcion: "Categoria Manopla",
        codigo: "VOR-002",
        categoria: "mano" },
    {
        id: 3,
        nombre: "Manopla AK-47",
        precio: 30.00,
        imagen: "imagenes/Manopla AK-47.jpeg",
        descripcion: "Categoria Manopla",
        codigo: "VOR-003",
        categoria: "mano"

    },
    {
        id: 4,
        nombre: "Manopla Clasica",
        precio: 15.00,
        imagen: "imagenes/Manopla Clasica.jpeg",
        descripcion: "Categoria Manopla",
        codigo: "VOR-004",
        categoria: "mano"
    },
    {
        id: 5,
        nombre: "Manopla Águila y Cobra",
        precio: 25.00,
        imagen: "imagenes/Manopla Águila y Cobra.jpeg",
        descripcion: "Categoria Manopla",
        codigo: "VOR-005",
        categoria: "mano"
    },
    {
        id: 6,
        nombre: "Manopla Huesos",
        precio: 25.00,
        imagen: "imagenes/Manopla Huesos.jpeg",
        descripcion: "Categoria Manopla",
        codigo: "VOR-006",
        categoria: "mano"
    },
    {
        id: 7,
        nombre: "Manopla Calavera",
        precio: 25.00,
        imagen: "imagenes/Manopla Calavera.jpeg",
        descripcion: "Categoria Manopla",
        codigo: "VOR-007",
        categoria: "mano"
    },
    {
        id: 8,
        nombre: "Manopla Dragón Escamado",
        precio: 25.00,
        imagen: "imagenes/Manopla Dragón Escamado.jpeg",
        descripcion: "Categoria Manopla",
        codigo: "VOR-008",
        categoria: "mano"
    },
        {
        id: 9,
        nombre: "Manopla Dados",
        precio: 25.00,
        imagen: "imagenes/Manopla Dados.jpeg",
        descripcion: "Categoria Manopla",
        codigo: "VOR-009",
        categoria: "mano"
    },
    {
        id: 10,
        nombre: "Anillo Calavera con Cordón",
        precio: 15.00,
        imagen: "imagenes/Anillo Calavera con Cordón.jpeg",
        descripcion: "Categoria Manopla",
        codigo: "VOR-010",
        categoria: "mano"
    },
    {
        id: 11,
        nombre: "Manopla Doble Águila",
        precio: 18.00,
        imagen: "imagenes/Manopla Doble Águila.jpeg",
        descripcion: "Categoria Manopla",
        codigo: "VOR-011",
        categoria: "mano"
    }
];
let carrito = JSON.parse(localStorage.getItem("carritoVORZEK")) || [];
function guardarCarrito() {
    localStorage.setItem("carritoVORZEK", JSON.stringify(carrito));
}
// ACTUALIZAR DATOS DEL CARRITO CON LOS PRECIOS ACTUALES
carrito = carrito.map(item => {
    const productoActual = productos.find(p => p.id === item.id);
    return productoActual ? { ...productoActual } : item;
});

guardarCarrito();
function mostrarNotificacion(nombreProducto) {
    const notificacion = document.getElementById("notificacion-carrito");
    notificacion.textContent = "✓ " + nombreProducto + " añadido al carrito";
    notificacion.classList.add("mostrar");
    setTimeout(() => {
        notificacion.classList.remove("mostrar");
    }, 2000);
}
function mostrarAvisoCarrito() {
    document.getElementById("aviso-carrito-vacio").classList.remove("oculto");
}
function cerrarAvisoCarrito() {
    document.getElementById("aviso-carrito-vacio").classList.add("oculto");
}
function mostrarProductos() {
    const contenedor = document.querySelector(".lista-productos");
    contenedor.innerHTML = "";
    productos.forEach(producto => {
        contenedor.innerHTML += `
            <div class="producto">
                <img src="${producto.imagen}" alt="${producto.nombre}">
                <h3>${producto.nombre}</h3>
                    <p class="descripcion">${producto.descripcion}</p>
                    <p class="codigo">Código: ${producto.codigo}</p>         
                    <p class="precio">S/ ${producto.precio.toFixed(2)}</p>
                <button onclick="agregarAlCarrito(${producto.id})">
                    AGREGAR AL CARRITO
                </button>
            </div>
        `;
    });
}
let categoriaSeleccionada = "todos";
function filtrarCategoria(categoria, boton) {
    categoriaSeleccionada = categoria;
    document.querySelectorAll(".categorias-productos button").forEach(elemento => {
        elemento.classList.remove("categoria-activa");
    });
    boton.classList.add("categoria-activa");
    buscarProductos();
}
function buscarProductos() {
    const busqueda = document.getElementById("buscar-producto").value.toLowerCase();
    const productosFiltrados = productos.filter(producto => {
        const coincideBusqueda =
            producto.nombre.toLowerCase().includes(busqueda) ||
            producto.descripcion.toLowerCase().includes(busqueda) ||
            producto.codigo.toLowerCase().includes(busqueda);
        const coincideCategoria =
            categoriaSeleccionada === "todos" ||
            producto.categoria === categoriaSeleccionada;
        return coincideBusqueda && coincideCategoria;
    });
    const contenedor = document.querySelector(".lista-productos");
    contenedor.innerHTML = "";
    if (productosFiltrados.length === 0) {
        contenedor.innerHTML = "<p class='sin-resultados'>No se encontraron productos.</p>";
        return;
    }
    productosFiltrados.forEach(producto => {
        contenedor.innerHTML += `
            <div class="producto">
                <img src="${producto.imagen}" alt="${producto.nombre}">
                <h3>${producto.nombre}</h3>
                <p class="descripcion">${producto.descripcion}</p>
                <p class="codigo">Código: ${producto.codigo}</p>
                <p class="precio">S/ ${producto.precio.toFixed(2)}</p>
                <button onclick="agregarAlCarrito(${producto.id})">
                    AGREGAR AL CARRITO
                </button>
            </div>
        `;
    });
}
function ordenarProductos() {
    const orden = document.getElementById("ordenar-precio").value;
    if (orden === "menor") {
        productos.sort((a, b) => a.precio - b.precio);
    } else if (orden === "mayor") {
        productos.sort((a, b) => b.precio - a.precio);
    } else {
        productos.sort((a, b) => a.id - b.id);
    }
    buscarProductos();
}
mostrarProductos();
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    carrito.push(producto);
    guardarCarrito();
    mostrarNotificacion(producto.nombre);
    document.getElementById("contador-carrito").textContent = carrito.length;
        mostrarCarrito();
    }
function mostrarCarrito() {
    const contenedor = document.getElementById("productos-carrito");
    contenedor.innerHTML = "";
    let total = 0;
    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <div class="carrito-vacio">
                <div class="icono-carrito-vacio">🛒</div>
                <h3>Tu carrito está vacío</h3>
                <p>Descubre nuestros productos y encuentra algo para ti.</p>
                <button onclick="alternarCarrito()">EXPLORAR PRODUCTOS</button>
            </div>
        `;
    }
    const productosAgrupados = {};
    carrito.forEach(producto => {
        if (productosAgrupados[producto.id]) {
            productosAgrupados[producto.id].cantidad++;
        } else {
            productosAgrupados[producto.id] = {
                ...producto,
                cantidad: 1
            };
        }
    });
    Object.values(productosAgrupados).forEach(producto => {
        contenedor.innerHTML += `
            <div class="producto-carrito">
                <img src="${producto.imagen}" alt="${producto.nombre}">
                <div class="info-producto-carrito">
                    <h3>${producto.nombre}</h3>
                    <p class="precio-carrito">S/ ${producto.precio.toFixed(2)}</p>
                    <div class="cantidad-carrito">
                        <button onclick="cambiarCantidad(${producto.id}, -1)">−</button>
                        <span>${producto.cantidad}</span>
                        <button onclick="cambiarCantidad(${producto.id}, 1)">+</button>
                    </div>
                    <p class="subtotal-carrito">
                        Subtotal: S/ ${(producto.precio * producto.cantidad).toFixed(2)}
                    </p>
                    <button class="eliminar-producto"
                        onclick="eliminarProducto(${producto.id})">
                        ELIMINAR
                    </button>
                </div>
            </div>
        `;
        total += producto.precio * producto.cantidad;
    });
    document.getElementById("contador-carrito").textContent = carrito.length;
    document.getElementById("contador-carrito-flotante").textContent = carrito.length;
    document.getElementById("total-carrito").textContent =
        "Total: S/ " + total.toFixed(2);
}
function alternarCarrito() {
    mostrarCarrito();
    const ventana = document.getElementById("ventana-carrito");
    const fondo = document.getElementById("fondo-carrito");
    ventana.classList.toggle("oculto");
    fondo.classList.toggle("oculto");
}
function eliminarDelCarrito(indice) {
    carrito.splice(indice, 1);
    document.getElementById("contador-carrito").textContent = carrito.length;
    mostrarCarrito();
}
function eliminarProducto(id) {
    productoPendienteEliminar = id;
    document.getElementById("confirmar-eliminar").classList.remove("oculto");
}
let productoPendienteEliminar = null;
function confirmarEliminacion() {
    carrito = carrito.filter(producto => producto.id !== productoPendienteEliminar);
    guardarCarrito();
    mostrarCarrito();
    cancelarEliminacion();
}
function cancelarEliminacion() {
    productoPendienteEliminar = null;
    document.getElementById("confirmar-eliminar").classList.add("oculto");
}
function comprarPorWhatsApp() {
    if (carrito.length === 0) {
    mostrarAvisoCarrito();
    return;
    }
    const contenedorEnvio = document.querySelector(".metodo-envio");
    const envioSeleccionado = document.querySelector('input[name="envio"]:checked');
    if (!envioSeleccionado) {
        contenedorEnvio.classList.add("error");
        return;
    }
    contenedorEnvio.classList.remove("error");
    const numeroVendedor = "51935799773";
    const numeroPedido = "VZ-" + Date.now().toString().slice(-6);
    let mensaje = "";
    let total = 0;
    const productosAgrupados = {};
    carrito.forEach(producto => {
        if (productosAgrupados[producto.id]) {
            productosAgrupados[producto.id].cantidad++;
        } else {
            productosAgrupados[producto.id] = {
                ...producto,
                cantidad: 1
            };
        }
    });
    mensaje += "🖤 *VORZEK STORE*\n";
    mensaje += "━━━━━━━━━━━━━━━━━━\n";
    mensaje += "📦 *NUEVO PEDIDO*\n";
    mensaje += `Código: *${numeroPedido}*\n\n`;
    mensaje += "🛍️ *DETALLE DE COMPRA*\n";
    mensaje += "──────────────────\n";
    Object.values(productosAgrupados).forEach(producto => {
        const subtotal = producto.precio * producto.cantidad;
        mensaje += `▪ *${producto.nombre}*\n`;
        mensaje += `   ${producto.cantidad} x S/ ${producto.precio.toFixed(2)}\n`;
        mensaje += `   Subtotal: *S/ ${subtotal.toFixed(2)}*\n\n`;
        total += subtotal;
    });
    mensaje += "──────────────────\n";
    mensaje += "🚚 *INFORMACIÓN DE ENVÍO*\n";
    mensaje += `Método: *${envioSeleccionado.value}*\n\n`;
    mensaje += "━━━━━━━━━━━━━━━━━━\n";
    mensaje += `💰 *TOTAL A PAGAR: S/ ${total.toFixed(2)}*\n`;
    mensaje += "━━━━━━━━━━━━━━━━━━\n\n";
    mensaje += "¡Gracias por elegir VORZEK! 🖤\n";
    mensaje += "Quedo atento a la confirmación de mi pedido.";
    const enlace = `https://wa.me/${numeroVendedor}?text=${encodeURIComponent(mensaje)}`;
    window.open(enlace, "_blank");
}
function cambiarCantidad(id, cambio) {
    const producto = productos.find(p => p.id === id);
    if (cambio > 0) {
        carrito.push(producto);
    } else {
        const cantidadActual = carrito.filter(p => p.id === id).length;
        if (cantidadActual === 1) {
            eliminarProducto(id);
            return;
        }
        const indice = carrito.findIndex(p => p.id === id);
        if (indice !== -1) {
            carrito.splice(indice, 1);
        }
    }
    guardarCarrito();
    document.getElementById("contador-carrito").textContent = carrito.length;
    mostrarCarrito();
}
mostrarCarrito();
document.querySelectorAll('input[name="envio"]').forEach(opcion => {
    opcion.addEventListener("change", () => {
        document.querySelector(".metodo-envio").classList.remove("error");
    });
});