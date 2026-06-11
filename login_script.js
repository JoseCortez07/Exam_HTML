
document
.getElementById("entrarForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let datos = {

        usuario:
        document.getElementById("usuario").value,

        password:
        document.getElementById("password").value
    };

    fetch("https://shorty-library-unloving.ngrok-free.dev/login",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body: JSON.stringify(datos)

    })

    .then(res=>res.text())

    .then(data=>{

        if(data == "Login correcto"){

            window.location.href =
            "Exam2.html";

        }

        else{

            alert(data);

        }

    });

});