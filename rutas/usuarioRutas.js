import { Router } from "express";
import { getUsers } from "../controllers/usuariosControlador.js";

const route = Router();

route.get("/usuarios", getUsers); //para optener todos los usuarios
route.get("/usuarios/:id", getUsers)  //para optener 1 usuario por id
route.post("/usuarios", CreateUser); //para crear usuario
route.patch("/usuarios/:id", updateUser); //para actualizar usuarios
route.delete("/usuarios/:id", deleteUser); //para eliminar usuarios


export default route;
