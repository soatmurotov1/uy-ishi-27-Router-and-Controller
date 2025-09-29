import express from "express"
import router from "./router/post.routes.js"



const app = express()
app.use(express.json())



app.use("/post", router)



app.listen(3000, () => {
    console.log("Server running on port 3000");
    
})