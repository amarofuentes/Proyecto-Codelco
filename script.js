function actualizar() {
let x = document.getElementById("slider").value;
let ct = 100 - x;
let cc = x;
let r = "";
if (ct > cc) r = "Conviene integrar";
else if (ct < cc) r = "Conviene mercado";
else r = "Punto óptimo";
document.getElementById("resultado").innerText =
"CT: " + ct + " | CC: " + cc + " → " + r;
}