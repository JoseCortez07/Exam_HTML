// REGISTRO

document
.getElementById("registroForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let datos = {

        nombre:
        document.getElementById("nombre").value,

        correo:
        document.getElementById("correo").value,

        usuario:
        document.getElementById("nuevoUsuario").value,

        password:
        document.getElementById("nuevaPassword").value
    };

    if(
        datos.nombre === "" ||
        datos.correo === "" ||
        datos.usuario === "" ||
        datos.password === ""
    ){

        alert("Completa todos los campos");
        return;
    }

    fetch("https://shorty-library-unloving.ngrok-free.dev/registro",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body: JSON.stringify(datos)

    })

    .then(res => res.text())

    .then(data => {

        alert(data);

        if(data === "Usuario registrado"){

            window.location.href = "login2.html";

        }

    })

    .catch(error => {

        console.log(error);
        alert("Error al conectar con el servidor");

    });

});