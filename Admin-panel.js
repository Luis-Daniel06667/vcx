// Escaneo de QR y almacenamiento
const asistencia = new Set();

function agregarALista(data) {
  if (!asistencia.has(data)) {
    asistencia.add(data);
    const li = document.createElement("li");
    li.textContent = data;
    document.getElementById("listaAsistencia").appendChild(li);
  }
}

function descargarLista() {
  const contenido = Array.from(asistencia).join("\n");
  const blob = new Blob([contenido], { type: "text/plain" });
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(blob);
  enlace.download = "asistencia.txt";
  enlace.click();
}

document.getElementById("descargarLista").addEventListener("click", descargarLista);

const qrScanner = new Html5Qrcode("reader");
Html5Qrcode.getCameras().then(devices => {
  if (devices && devices.length) {
    qrScanner.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: 250 },
      qrCodeMessage => {
        agregarALista(qrCodeMessage);
      },
      error => {}
    );
  }
});

// Generador de QR con cruz
const formQR = document.getElementById("formQR");
formQR.addEventListener("submit", e => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const ruta = document.getElementById("ruta").value.trim();
  const region = document.getElementById("region").value.trim();

  const data = JSON.stringify({ nombre, ruta, region });
  const canvas = document.createElement("canvas");

  QRCode.toCanvas(canvas, data, { width: 256 }, function (error) {
    if (error) console.error(error);

    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.strokeStyle = "red";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(w * 0.4, h * 0.4);
    ctx.lineTo(w * 0.6, h * 0.6);
    ctx.moveTo(w * 0.6, h * 0.4);
    ctx.lineTo(w * 0.4, h * 0.6);
    ctx.stroke();

    const contenedor = document.getElementById("qrGenerado");
    contenedor.innerHTML = "";
    contenedor.appendChild(canvas);
  });
});
