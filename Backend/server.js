const express = require('express')

const app = express()

app.get('/',async(req ,res)=>{
    return res.status(200).json({
        success:true,
        message:"Hello this is first docker webserver"
    })
})


app.listen(3000,()=>{
    console.log("server is running")
})