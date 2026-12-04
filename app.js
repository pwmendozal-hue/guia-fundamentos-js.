// =========================================================
// SECCIÓN PREVIA: VERIFICACIÓN DE ENLACE EXTERNO
// =========================================================
console.log("=== Guía de Fundamentos de JavaScript Iniciada ===");

function probarIntegracion() {
  const mensaje = "Conexión exitosa: HTML enlazado con app.js externo.";
  console.log("[Sección Previa]", mensaje);
  document.getElementById("out-integracion").innerHTML = `
    <span class="text-success fw-bold">✔ ${mensaje}</span><br>
    <span class="text-muted">Hora de ejecución: ${new Date().toLocaleTimeString()}</span>
  `;
}

// =========================================================
// 1. DECLARACIÓN DE VARIABLES Y TIPOS DE DATOS
// =========================================================
function ejecutarVariables() {
  const empresa = "ConectaNet";
  let megasContratados = 200;
  let servicioActivo = true;
  let tecnicoAsignado = null;
  let fechaCorte;

  // Reasignación con let
  megasContratados = 400;

  console.log("=== 1. Variables ===");
  console.log({ empresa, megasContratados, servicioActivo, tecnicoAsignado, fechaCorte });

  document.getElementById("out-variables").innerHTML = `
    <div><strong>empresa</strong> (const): "${empresa}" → <em>${typeof empresa}</em></div>
    <div><strong>megasContratados</strong> (let reasignado): ${megasContratados} → <em>${typeof megasContratados}</em></div>
    <div><strong>servicioActivo</strong> (let): ${servicioActivo} → <em>${typeof servicioActivo}</em></div>
    <div><strong>tecnicoAsignado</strong>: ${tecnicoAsignado} → <em>object (null)</em></div>
    <div><strong>fechaCorte</strong>: ${fechaCorte} → <em>${typeof fechaCorte}</em></div>
  `;
}

// =========================================================
// 2. OPERADORES ARITMÉTICOS
// =========================================================
function ejecutarAritmeticos() {
  let costoPlan = 30;
  let costoInstalacion = 15;
  let meses = 3;

  let subtotal = (costoPlan * meses) + costoInstalacion;
  let descuento = subtotal - 10;
  let cuotaMensual = (descuento / meses).toFixed(2);
  let residuoCuadrillas = 17 % 5;
  let capacidadBase = 2 ** 3;

  let ordenesCompletadas = 10;
  ordenesCompletadas++;
  let trasIncremento = ordenesCompletadas;
  ordenesCompletadas--;
  let trasDecremento = ordenesCompletadas;

  console.log("=== 2. Operadores Aritméticos ===");
  console.log({ subtotal, descuento, cuotaMensual, residuoCuadrillas, capacidadBase, trasIncremento, trasDecremento });

  document.getElementById("out-aritmeticos").innerHTML = `
    <div>Subtotal ((30 * 3) + 15): <strong>$${subtotal}</strong></div>
    <div>Con descuento (subtotal - 10): <strong>$${descuento}</strong></div>
    <div>Cuota mensual (95 / 3): <strong>$${cuotaMensual}</strong></div>
    <div>Residuo (17 % 5): <strong>${residuoCuadrillas}</strong> | Potencia (2 ** 3): <strong>${capacidadBase}</strong></div>
    <div>Incremento (++): <strong>${trasIncremento}</strong> | Decremento (--): <strong>${trasDecremento}</strong></div>
  `;
}

// =========================================================
// 3. OPERADORES LÓGICOS
// =========================================================
function ejecutarLogicos() {
  let nivelSenal = -18;
  let pagoAlDia = true;
  let zonaConFalla = false;

  let navegacionOptima = (nivelSenal >= -24 && nivelSenal <= -12) && pagoAlDia;
  let requiereSoporte = zonaConFalla || (nivelSenal < -25);
  let redOperativa = !zonaConFalla;

  console.log("=== 3. Operadores Lógicos ===");
  console.log({ navegacionOptima, requiereSoporte, redOperativa });

  document.getElementById("out-logicos").innerHTML = `
    <div>Valores: señal = ${nivelSenal} dBm, pagoAlDia = ${pagoAlDia}, zonaConFalla = ${zonaConFalla}</div>
    <hr class="my-1">
    <div><strong>AND (&amp;&amp;)</strong> navegacionOptima: <span class="badge bg-success">${navegacionOptima}</span></div>
    <div><strong>OR (||)</strong> requiereSoporte: <span class="badge bg-secondary">${requiereSoporte}</span></div>
    <div><strong>NOT (!)</strong> redOperativa: <span class="badge bg-primary">${redOperativa}</span></div>
  `;
}

// =========================================================
// 4. CONDICIONES SIMPLES (IF / ELSE IF / ELSE)
// =========================================================
function diagnosticarSenal(dbm) {
  if (dbm >= -22 && dbm <= -12) {
    return { texto: "Señal Óptima: Instalación aprobada.", clase: "text-success" };
  } else if (dbm < -22 && dbm >= -27) {
    return { texto: "Advertencia: Señal débil, revisar conector.", clase: "text-warning" };
  } else {
    return { texto: "Alerta Crítica: Fuera de rango, no certificar.", clase: "text-danger" };
  }
}

function ejecutarCondicional() {
  const valor = Number(document.getElementById("inputDbm").value);
  const resultado = diagnosticarSenal(valor);

  console.log("=== 4. Condicionales ===", `Entrada: ${valor} dBm -> ${resultado.texto}`);

  document.getElementById("out-condicionales").innerHTML = `
    <div>Lectura ingresada: <strong>${valor} dBm</strong></div>
    <div class="fw-bold mt-1 ${resultado.clase}">${resultado.texto}</div>
  `;
}

// =========================================================
// 5. ESTRUCTURA SWITCH Y CASE
// =========================================================
function obtenerPrioridad(tipoCliente) {
  switch (tipoCliente) {
    case "CORPORATIVO":
      return "SLA 4 horas - Atención inmediata.";
    case "PYME":
      return "SLA 12 horas - Atención prioritaria.";
    case "RESIDENCIAL":
      return "SLA 24 horas - Atención estándar.";
    default:
      return "Tipo de cliente no reconocido (bloque default).";
  }
}

function ejecutarSwitch() {
  const seleccion = document.getElementById("selectCliente").value;
  const respuesta = obtenerPrioridad(seleccion);

  console.log("=== 5. Switch ===", `Caso: ${seleccion} -> ${respuesta}`);

  document.getElementById("out-switch").innerHTML = `
    <div>Caso evaluado: <strong>"${seleccion}"</strong></div>
    <div class="text-primary fw-bold mt-1">${respuesta}</div>
  `;
}

// =========================================================
// 6. MANEJO DE ARRAYS (ARREGLOS)
// =========================================================
let cuadrillas = ["Cuadrilla Norte", "Cuadrilla Centro", "Cuadrilla Sur"];
let contadorNuevas = 1;

function renderizarCuadrillas(accion = "Estado inicial") {
  let listadoHTML = "";
  for (let i = 0; i < cuadrillas.length; i++) {
    listadoHTML += `<span class="badge bg-dark me-1 mb-1">[${i}] ${cuadrillas[i]}</span>`;
  }

  console.log(`=== 6. Arrays (${accion}) ===`, cuadrillas);

  document.getElementById("out-arrays").innerHTML = `
    <div class="text-muted mb-1">Acción: <strong>${accion}</strong> | Total (.length): <strong>${cuadrillas.length}</strong></div>
    <div>Primer elemento [0]: <strong>${cuadrillas[0] || "Vacío"}</strong></div>
    <div class="mt-2">${listadoHTML || "<em>El arreglo está vacío</em>"}</div>
  `;
}

function agregarCuadrilla() {
  const nueva = `Cuadrilla Apoyo #${contadorNuevas++}`;
  cuadrillas.push(nueva);
  renderizarCuadrillas(`.push("${nueva}")`);
}

function eliminarCuadrilla() {
  const eliminada = cuadrillas.pop();
  renderizarCuadrillas(eliminada ? `.pop() eliminó "${eliminada}"` : ".pop() sin elementos");
}

function reiniciarCuadrillas() {
  cuadrillas = ["Cuadrilla Norte", "Cuadrilla Centro", "Cuadrilla Sur"];
  contadorNuevas = 1;
  renderizarCuadrillas("Lista reiniciada");
}

// Inicializar vista del arreglo al cargar la página
renderizarCuadrillas();