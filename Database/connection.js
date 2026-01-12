const mongoose = require('mongoose')

mongoose.connect(process.env.DATABASE_LOCAL)
.then(()=>{
    console.log("Database connected sucessfully")
})
.catch((error)=>{
    console.log(error)
})