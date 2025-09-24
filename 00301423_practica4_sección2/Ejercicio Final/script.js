function mostrarActividad() {
  let dia = document.getElementById("diaSemana").value;
  let actividad = Actividad(dia);
  document.getElementById("actividadResultado").innerText = actividad;
}

function Actividad(dia) {
  let diaSemana = dia.charAt(0).toUpperCase() + dia.slice(1).toLowerCase();
  switch (diaSemana) {
    case "Lunes":
      alert("Atender un cliente en especifico");
      break;
    case "Martes":
      alert("Visitar agencia fuera de la ciudad");
      break;
    case "Miercoles":
      alert("LLevar mi hija al ballet");
      break;
    case "Jueves":
      alert("Priorizar entregas de desarrol lo");
      break;
    case "Viernes":
      alert("Atender problemas de forma remota");
      break;
    case "Sabado":
      alert("Hacer lo que mi esposa desea");
      break;
    default:
      alert(
        "No reconozco ese dia.\n" +
          "Recuerda la primera letra en mayuscula y el resto en minuscula sin tilde"
      );
  }
  return ;
}
