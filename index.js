const express = require("express")
const mysql = require("mysql2")
const methodOverride = require("method-override")
const app = express()
const PORT = 3000

app.set("view engine", "ejs");
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static("public"))
app.use(methodOverride("_method"))

const conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_usuarios"
})

//Mostrar Datos

app.get("/", (req,res) => {
    const sql = "SELECT * FROM tb_tabla"
    conexion.query(sql,(error, results) => {
        if(error) throw error;
        res.render("formulario", {users: results})
    })
})

//Tomar datos del usuario

app.post("/validar", (req,res) => {
    const sql = "INSERT INTO tb_tabla (nombre, correo, password) VALUES (?,?,?)"
    const {name, email, pass} = req.body 
    const values = [name, email, pass]
    conexion.query(sql, values, (error, results) => {
        if (error) throw error
        res.send("USUARIO GUARDADO")
    })
})

//Eliminar Datos

app.post("/eliminar/:id", (req, res) => {
    const sql = "DELETE FROM tb_tabla WHERE id = ?"
    const id = req.params.id
    conexion.query(sql,{id},(error, results) =>{
        if (error) throw error
        res.redirect("/")
    })
})

//Editar Datos

app.put("/actualizar/:id", (req,res) =>{
    const id = req.params.id
    const sql = "UPDATE tb_tabla SET nombre=?, correo=?, password=? WHERE id=?"
    const {name, email, pass} = req.body
    const values = [name, email, pass, id]
    conexion.query(sql, values, (error, results) =>{
        if(error) throw error
        res.redirect("/")
    })
})

app.get("/editar/:id", (req,res) => {
    const id = req.params.id
    const sql = "SELECT * FROM tb_tabla WHERE id = ?"
    conexion.query(sql,[id],(error, results) =>{
        if(error) throw error
        res.render("editar", {user:results[0]})
    })
})

//Donde aparece la página

app.listen(PORT, () => {
    console.log("Servidor Encendido en PORT")
})




