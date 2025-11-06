
import { sequelize } from "../db/config.js";
import { DataTypes, DataTypes } from "sequelize";

export const Usuario = sequelize.define("Usuario",{
    id:{
        Types: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    cedula:{
        Types: DataTypes.INTEGER,
        allowNull:false
    },   
    nombre:{
        Types: DataTypes.STRNG,
        allowNull:false
    },
    email:{
        Types: DataTypes.STRING,
        allowNull:false  
    },   

}, {timestams:false})
