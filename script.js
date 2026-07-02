const boton = document.getElementById("btnCalcular");
const inputNumero = document.getElementById("numeroInput");
const contenedorResultado = document.getElementById("resultado");

boton.addEventListener("click", function() {
   
    const numero = Number(inputNumero.value);

    if (inputNumero.value === "" || !inputNumero.validity.valid) {
        contenedorResultado.innerHTML = `<span class="error-text">❌ Error: Por favor, introduce un número válido.</span>`;
        return;
    }

    let factorial = 1;
    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }

    contenedorResultado.innerHTML = `El factorial de <span class="success-text">${numero}!</span> es: <strong>${factorial}</strong>`;
});