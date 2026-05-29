let cargaTotal = 0;

function adicionarCarga(quantidade) {

    if (cargaTotal > 300) {
        alert("O elevador está bloqueado por segurança! Remova a carga.");
        return;
    }

    const visor = document.querySelector('#peso-visor');
    const statusLuz = document.querySelector('#statusLuz'); 
    
    cargaTotal += quantidade;
    visor.textContent = cargaTotal;

    if (cargaTotal > 300) {
        statusLuz.textContent = "ALERTA: SOBRECARGA! ELEVADOR BLOQUEADO";
        statusLuz.classList.add("alertaPerigo");
        
        
        bloquearBotoes(true);
    } 
}

function limparCarga() {
    const visor = document.querySelector('#peso-visor');
    const statusLuz = document.querySelector('#statusLuz');

    cargaTotal = 0;
    visor.textContent = cargaTotal;
    statusLuz.textContent = "SISTEMA OK";
    statusLuz.classList.remove("alertaPerigo");
    
   
    bloquearBotoes(false);
}


function bloquearBotoes(status) {
    
    const botaoAdicionar = document.querySelector("button[onclick*='adicionarCarga']");
    
    if (botaoAdicionar) {
        botaoAdicionar.disabled = status; 
    }
}