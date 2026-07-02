import express from 'express'
import cors from 'cors'
import { adminAuthRouter, userAuthRouter } from './Routers/authRoutes'
const app=express()
app.use(express.json())
app.use(cors())
app.use('/user',userAuthRouter)
app.use('/admin',adminAuthRouter)

app.listen(4000,()=>{
    console.log('Course Selling App Server running at port 4000')
})