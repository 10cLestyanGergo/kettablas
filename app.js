import express from 'express';
//import * as db from 'data/database.sqlite'
import cors from "cors"
import usersRoutes from "./routes/usersRoutes.js"
import postRoutes from "./routes/postRoutes.js"

const PORT = 3000

const app = express()

app.use(express.json())
app.use(cors())

app.use("/users",usersRoutes);
app.use("/post",postRoutes);

app.use((err,req,res,next) => {
    if (err){
        res.status(500).json({message: err.message})
    }
})

app.listen(PORT, () => {
    console.log(`Server runs on ${PORT}`)
})