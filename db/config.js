import { Sequelize } from "sequelize"

export const sequelize = new Sequelize("CUN", "root", "root",{
    host: "localhots",
    dialect: "myaql"
})