import express from "express";
import "dotenv/config";
import usuariosRutas from "./rutas/usuarioRutas.js"

const app = express();

app.use(express.json());

app.use("/API",usuariosRutas);


app.listen(process.env.PORT,() =>{
    console.log(`Server Rumming On Port ${process.env.PORT}`);
});