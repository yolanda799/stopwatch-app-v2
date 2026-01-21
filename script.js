let intervalo =null;
let millisegundos = 0;
let lightMode = false;

function iniciar(){
    if ( intervalo != null) return;
    intervalo = setInterval(()=>{
        millisegundos +=10;
        actualizar();
    },10);

    document.getElementById("iconStart").innerText = "pause";
    document.getElementById("iconPause").innerText = "play_arrow";
    
}

function pausar(){
    clearInterval(intervalo);
    intervalo = null;
    document.getElementById("iconStart").innerText = "play_arrow";
    document.getElementById("iconPause").innerText = "pause";

}
function clicarPause(){
    if(intervalo !== null){
        pausar();

    }else{
        iniciar();
    }
}
function reiniciar(){
    clearInterval(intervalo);
    intervalo = null;
    millisegundos = 0;
    actualizar();
    document.getElementById("iconStart").innerText = "play_arrow";
    document.getElementById("iconPause").innerText = "pause";

}

function actualizar(){
    let ms = millisegundos % 1000;
    let totalSeg = Math.floor(millisegundos / 1000);
    let seg = totalSeg % 60;
    let totalMin = Math.floor(totalSeg / 60);
    let min  = Math.floor(totalMin % 60);
    let hr = Math.floor(totalMin / 60);

    document.getElementById("hr").innerHTML = formatar(hr);
    document.getElementById("min").innerHTML = formatar(min);
    document.getElementById("seg").innerHTML = formatar(seg);
    document.getElementById("ms").innerHTML = formatar(ms);
}

function formatar( valor){
    return valor < 10 ? "0" + valor : valor;
    
}

function formatarMs( valor){
    return valor < 100 ? (valor < 10 ? "00" + valor : "0" + valor) : valor;

}

function clicadoLight() {
    document.body.classList.toggle("light-mode");
    const icon = document.getElementById("iconMood");

    if (document.body.classList.contains("light-mode")) {
        icon.className = "fa-solid fa-moon";
        localStorage.setItem("mode", "light");
    } else {
        icon.className = "fa-solid fa-sun";
        localStorage.setItem("mode", "dark");
    }
}


document.getElementById("toggleMood").addEventListener("click", clicadoLight);
const estadoSalvo = localStorage.getItem("mode");
const icon = document.getElementById("iconMood");
if( estadoSalvo === "light") {
    document.body.classList.add("light-mode");
    const icon = document.getElementById("iconMood");
    icon.className = "fa-solid fa-moon";

}else{
    document.body.classList.remove("light-mode");
    const icon = document.getElementById("iconMood");
    icon.className = "fa-solid fa-sun";

}