function agregarTarea() {

  let texto = document.getElementById("tareaInput").value;
  let estado = document.getElementById("estadoSelect").value;
  let contenedor = document.getElementById("listaTareas");

  if (texto === "") {
    alert("Escribe una tarea");
    return;
  }

  let tarjeta = document.createElement("div");
  tarjeta.classList.add("tarjeta");

  if (estado === "Pendiente") tarjeta.classList.add("Pendiente");
  if (estado === "En Proceso") tarjeta.classList.add("EnProceso");
  if (estado === "Finalizado") tarjeta.classList.add("Finalizado");

  tarjeta.innerHTML = `
    <span class="eliminar" onclick="eliminarTarea(this)">X</span>
    <strong>${texto}</strong> <br>
    <small>${estado}</small>
  `;

  contenedor.appendChild(tarjeta);

  document.getElementById("tareaInput").value = "";
}


function eliminarTarea(boton) {
  boton.parentElement.remove();

  
}