// Seleccionar formulario y resultados
const form = document.getElementById("fichaMedica");
const resultados = document.getElementById("resultados");

// Obtener datos guardados en LocalStorage
function obtenerDatos() {
  return JSON.parse(localStorage.getItem("fichasMedicas") || "[]");
}

// Guardar datos
form.addEventListener("submit", function(e) {
  e.preventDefault(); // Evitar recargar la página

  const formData = new FormData(form);
  const ficha = Object.fromEntries(formData.entries());

  // Validar que no exista el mismo RUT
  const fichas = obtenerDatos();
  if (fichas.some(f => f.rut === ficha.rut)) {
    alert("¡Ya existe un registro con este RUT!");
    return;
  }

  fichas.push(ficha);
  localStorage.setItem("fichasMedicas", JSON.stringify(fichas));

  alert("Ficha guardada correctamente");
  form.reset();
});

// Buscar registros por apellido
function buscar() {
  const apellidoBuscado = document.getElementById("buscarApellido").value.toLowerCase();
  const fichas = obtenerDatos();
  const encontrados = fichas.filter(f => f.apellidos.toLowerCase().includes(apellidoBuscado));

  resultados.innerHTML = ""; // Limpiar resultados

  if (encontrados.length === 0) {
    resultados.innerHTML = "<li>No se encontraron resultados</li>";
    return;
  }

  encontrados.forEach(f => {
    const li = document.createElement("li");
    li.textContent = `${f.nombres} ${f.apellidos} - ${f.rut} `;

    // Crear botón de eliminar
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.style.marginLeft = "10px";
    btnEliminar.onclick = () => eliminarRegistro(f.rut);

    li.appendChild(btnEliminar);
    resultados.appendChild(li);
  });
}

// Eliminar registro por RUT
function eliminarRegistro(rut) {
  if (!confirm("¿Estás seguro de eliminar este registro?")) return;

  let fichas = obtenerDatos();
  fichas = fichas.filter(f => f.rut !== rut); // eliminar el registro
  localStorage.setItem("fichasMedicas", JSON.stringify(fichas));

  alert("Registro eliminado correctamente");
  buscar(); // actualizar la lista de resultados
}
