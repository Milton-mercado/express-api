import { Usuario } from "../models/usuarioModels.js";

export const getUsers = async(req, res) => {
    try {
        const getData = await Usuario.findAll()
        if (getData.length === 0) throw new Error("No existe usuario en la bd"),
        res.status(200).json(getData)
            
    } catch (error) {
        console.log(error);
        res.status(404).json(error) 
    }
};