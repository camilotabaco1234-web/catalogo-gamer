const buscador = document.getElementById("buscador");

const tarjetas = document.querySelectorAll(".tarjeta");

const mensaje = document.getElementById("mensaje");


// BUSCADOR

buscador.addEventListener("input", () => {

    const texto = buscador.value.toLowerCase();

    let encontrados = 0;

    tarjetas.forEach((tarjeta) => {

        const titulo =
            tarjeta.querySelector("h2")
            .textContent
            .toLowerCase();

        const descripcion =
            tarjeta.querySelector("p")
            .textContent
            .toLowerCase();

        if(
            titulo.includes(texto) ||
            descripcion.includes(texto)
        ){

            tarjeta.style.display = "block";

            encontrados++;

        }else{

            tarjeta.style.display = "none";

        }

    });

    if(encontrados === 0){

        mensaje.style.display = "block";

    }else{

        mensaje.style.display = "none";

    }

});


modoBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        modoBtn.textContent = "☀️ Modo Claro";

    }else{

        modoBtn.textContent = "🌙 Modo Oscuro";

    }

});