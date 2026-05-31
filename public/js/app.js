const API_URL = '/api/burgerking';

const formulario = document.getElementById('formularioProducto');
const productoId = document.getElementById('productoId');
const nombreProducto = document.getElementById('nombreProducto');
const categoria = document.getElementById('categoria');
const descripcion = document.getElementById('descripcion');
const ingredientes = document.getElementById('ingredientes');
const precio = document.getElementById('precio');
const calorias = document.getElementById('calorias');
const tamanio = document.getElementById('tamanio');
const sucursal = document.getElementById('sucursal');
const pais = document.getElementById('pais');
const imagenUrl = document.getElementById('imagenUrl');
const disponible = document.getElementById('disponible');
const alerta = document.getElementById('alerta');
const tituloFormulario = document.getElementById('tituloFormulario');
const modoFormulario = document.getElementById('modoFormulario');
const btnGuardar = document.getElementById('btnGuardar');
const btnCancelar = document.getElementById('btnCancelar');
const btnNuevo = document.getElementById('btnNuevo');
const btnRecargar = document.getElementById('btnRecargar');
const contenedorProductos = document.getElementById('contenedorProductos');
const contadorProductos = document.getElementById('contadorProductos');
const contadorDisponibles = document.getElementById('contadorDisponibles');
const contadorCategorias = document.getElementById('contadorCategorias');
const busqueda = document.getElementById('busqueda');
const apiEstado = document.getElementById('apiEstado');

let productos = [];

const escaparHTML = (valor = '') => String(valor)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

const mostrarAlerta = (mensaje, tipo = 'success') => {
  alerta.className = `alert alert-${tipo}`;
  alerta.textContent = mensaje;

  setTimeout(() => {
    alerta.className = 'alert d-none';
    alerta.textContent = '';
  }, 3500);
};

const setEstadoApi = (activo) => {
  apiEstado.className = activo
    ? 'badge rounded-pill text-bg-success'
    : 'badge rounded-pill text-bg-danger';
  apiEstado.textContent = activo ? 'API activa' : 'API error';
};

const limpiarFormulario = () => {
  formulario.reset();
  productoId.value = '';
  pais.value = 'Ecuador';
  disponible.checked = true;
  tituloFormulario.textContent = 'Agregar producto';
  modoFormulario.textContent = 'POST';
  btnGuardar.innerHTML = '<i class="bi bi-save"></i> Guardar';
  btnCancelar.classList.add('d-none');
};

const obtenerDatosFormulario = () => ({
  nombreProducto: nombreProducto.value.trim(),
  categoria: categoria.value,
  descripcion: descripcion.value.trim(),
  ingredientes: ingredientes.value
    .split(',')
    .map((ingrediente) => ingrediente.trim())
    .filter(Boolean),
  precio: Number(precio.value),
  calorias: Number(calorias.value),
  tamanio: tamanio.value,
  disponible: disponible.checked,
  sucursal: sucursal.value.trim(),
  pais: pais.value.trim(),
  imagenUrl: imagenUrl.value.trim()
});

const actualizarMetricas = (lista) => {
  const categorias = new Set(lista.map((producto) => producto.categoria));
  contadorProductos.textContent = String(lista.length);
  contadorDisponibles.textContent = String(lista.filter((producto) => producto.disponible).length);
  contadorCategorias.textContent = String(categorias.size);
};

const crearTarjetaProducto = (producto) => {
  const imagen = producto.imagenUrl
    ? `<img src="${escaparHTML(producto.imagenUrl)}" alt="${escaparHTML(producto.nombreProducto)}">`
    : '<div class="product-placeholder"><i class="bi bi-cup-hot-fill"></i></div>';

  const ingredientesTexto = Array.isArray(producto.ingredientes)
    ? producto.ingredientes.map(escaparHTML).join(', ')
    : 'Sin ingredientes';

  const estado = producto.disponible
    ? '<span class="badge text-bg-success">Disponible</span>'
    : '<span class="badge text-bg-secondary">No disponible</span>';

  return `
    <div class="col-12 col-md-6 col-xxl-4">
      <article class="card product-card">
        <div class="product-media">${imagen}</div>
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
            <span class="badge category-badge">${escaparHTML(producto.categoria)}</span>
            ${estado}
          </div>
          <h3 class="h5 fw-bold mb-2">${escaparHTML(producto.nombreProducto)}</h3>
          <p class="text-muted small mb-3">${escaparHTML(producto.descripcion)}</p>
          <p class="ingredient-list small mb-2">
            <strong>Ingredientes:</strong> ${ingredientesTexto}
          </p>
          <p class="product-meta mb-1">
            <i class="bi bi-rulers"></i> ${escaparHTML(producto.tamanio)}
            <span class="mx-1">|</span>
            <i class="bi bi-fire"></i> ${Number(producto.calorias)} cal
          </p>
          <p class="product-meta mb-3">
            <i class="bi bi-geo-alt"></i> ${escaparHTML(producto.sucursal)}, ${escaparHTML(producto.pais)}
          </p>
          <div class="mt-auto d-flex align-items-center justify-content-between gap-2">
            <span class="price">$${Number(producto.precio).toFixed(2)}</span>
            <div class="card-actions btn-group">
              <button class="btn btn-outline-primary btn-sm" type="button" data-action="edit" data-id="${producto._id}">
                <i class="bi bi-pencil-square"></i>
              </button>
              <button class="btn btn-outline-danger btn-sm" type="button" data-action="delete" data-id="${producto._id}">
                <i class="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  `;
};

const renderizarProductos = () => {
  const texto = busqueda.value.trim().toLowerCase();
  const productosFiltrados = productos.filter((producto) => {
    const contenido = [
      producto.nombreProducto,
      producto.categoria,
      producto.descripcion,
      producto.sucursal,
      producto.pais
    ].join(' ').toLowerCase();

    return contenido.includes(texto);
  });

  actualizarMetricas(productosFiltrados);

  if (productosFiltrados.length === 0) {
    contenedorProductos.innerHTML = `
      <div class="col-12">
        <div class="empty-state">
          <div>
            <i class="bi bi-inbox fs-1"></i>
            <p class="fw-semibold mt-2 mb-0">No hay productos para mostrar.</p>
          </div>
        </div>
      </div>
    `;
    return;
  }

  contenedorProductos.innerHTML = productosFiltrados.map(crearTarjetaProducto).join('');
};

const cargarProductos = async () => {
  contenedorProductos.innerHTML = `
    <div class="col-12">
      <div class="alert alert-info">Cargando productos...</div>
    </div>
  `;

  try {
    const respuesta = await fetch(API_URL);
    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(resultado.mensaje || 'No se pudo cargar la lista.');
    }

    productos = resultado.data || [];
    setEstadoApi(true);
    renderizarProductos();
  } catch (error) {
    setEstadoApi(false);
    contenedorProductos.innerHTML = `
      <div class="col-12">
        <div class="alert alert-danger">${escaparHTML(error.message)}</div>
      </div>
    `;
  }
};

const guardarProducto = async (event) => {
  event.preventDefault();

  try {
    const datos = obtenerDatosFormulario();
    const id = productoId.value;
    const esEdicion = Boolean(id);

    const respuesta = await fetch(esEdicion ? `${API_URL}/${id}` : API_URL, {
      method: esEdicion ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(datos)
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(resultado.error || resultado.mensaje || 'No se pudo guardar el producto.');
    }

    mostrarAlerta(
      esEdicion ? 'Producto actualizado correctamente.' : 'Producto creado correctamente.',
      'success'
    );
    limpiarFormulario();
    await cargarProductos();
  } catch (error) {
    mostrarAlerta(error.message, 'danger');
  }
};

const cargarProductoEnFormulario = async (id) => {
  try {
    const respuesta = await fetch(`${API_URL}/${id}`);
    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(resultado.mensaje || 'No se pudo obtener el producto.');
    }

    const producto = resultado.data;
    productoId.value = producto._id;
    nombreProducto.value = producto.nombreProducto;
    categoria.value = producto.categoria;
    descripcion.value = producto.descripcion;
    ingredientes.value = Array.isArray(producto.ingredientes) ? producto.ingredientes.join(', ') : '';
    precio.value = producto.precio;
    calorias.value = producto.calorias;
    tamanio.value = producto.tamanio;
    sucursal.value = producto.sucursal;
    pais.value = producto.pais;
    imagenUrl.value = producto.imagenUrl || '';
    disponible.checked = Boolean(producto.disponible);

    tituloFormulario.textContent = 'Editar producto';
    modoFormulario.textContent = 'PUT';
    btnGuardar.innerHTML = '<i class="bi bi-pencil-square"></i> Actualizar';
    btnCancelar.classList.remove('d-none');
    formulario.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (error) {
    mostrarAlerta(error.message, 'danger');
  }
};

const eliminarProducto = async (id) => {
  const confirmado = window.confirm('Confirmar eliminacion del producto.');

  if (!confirmado) {
    return;
  }

  try {
    const respuesta = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });
    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(resultado.mensaje || 'No se pudo eliminar el producto.');
    }

    mostrarAlerta('Producto eliminado correctamente.', 'success');
    await cargarProductos();
  } catch (error) {
    mostrarAlerta(error.message, 'danger');
  }
};

contenedorProductos.addEventListener('click', (event) => {
  const boton = event.target.closest('button[data-action]');

  if (!boton) {
    return;
  }

  const { action, id } = boton.dataset;

  if (action === 'edit') {
    cargarProductoEnFormulario(id);
  }

  if (action === 'delete') {
    eliminarProducto(id);
  }
});

formulario.addEventListener('submit', guardarProducto);
btnCancelar.addEventListener('click', limpiarFormulario);
btnNuevo.addEventListener('click', () => {
  limpiarFormulario();
  formulario.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
btnRecargar.addEventListener('click', cargarProductos);
busqueda.addEventListener('input', renderizarProductos);
document.addEventListener('DOMContentLoaded', cargarProductos);
