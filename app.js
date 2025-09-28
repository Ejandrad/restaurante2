const API = "https://TU-BACKEND.onrender.com/api";

async function registrarCliente() {
  let res = await fetch(API + "/clientes/registrar", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({nombre:"Juan", email:"juan@test.com", telefono:"12345"})
  });
  document.getElementById("output").innerText = JSON.stringify(await res.json(), null, 2);
}

async function crearOrden() {
  let res = await fetch(API + "/ordenes", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({cliente_id:1, plato:"Pizza"})
  });
  document.getElementById("output").innerText = JSON.stringify(await res.json(), null, 2);
}