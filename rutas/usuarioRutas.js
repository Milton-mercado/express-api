import { Router } from "express";
import { getUsers } from "../controllers/usuariosControlador.js";

const route = Router();

route.get("/usuarios", getUsers);

export default route;
