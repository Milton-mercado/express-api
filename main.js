import express from "express"
import "dotenv/config"
const app = express()

app.use("/estudiantes",(req, res)=>{
})

app. listen(process.env.PORT, ()=>  console.log(`Servidor corriendo Puesto ${process.env.PORT}`))
