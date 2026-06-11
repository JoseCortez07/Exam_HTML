const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname)));


const conexion = mysql.createConnection({

    host: "127.0.0.1",
    user: "root",
    password: "1234",
    database: "Html_pag"

});

conexion.connect((error)=>{

    if(error){

        console.log(error);

    }

    else{

        console.log("Conectado a MySQL");

    }

});

app.post("/registro",(req,res)=>{

    const datos = req.body;

    let sql = `
    INSERT INTO usuarios
    (nombre,correo,usuario,password)
    VALUES(?,?,?,?)
    `;

    conexion.query(

        sql,

        [
            datos.nombre,
            datos.correo,
            datos.usuario,
            datos.password
        ],

        (error,resultado)=>{

            if(error){

                res.send(error);

            }

            else{

                res.send("Usuario registrado");

            }

        }

    );

});

app.post("/login",(req,res)=>{

    const {usuario,password} = req.body;

    let sql = `
    SELECT * FROM usuarios
    WHERE usuario=? AND password=?
    `;

    conexion.query(

        sql,

        [usuario,password],

        (error,resultado)=>{

            if(error){

                res.send(error);

            }

            else if(resultado.length > 0){

                res.send("Login correcto");

            }

            else{

                res.send("Usuario o contraseña incorrectos");

            }

        }

    );
});

app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "login2.html"));

});

app.listen(3000, ()=>{

    console.log("Servidor corriendo en puerto 3000");

});