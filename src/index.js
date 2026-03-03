import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './config/db.js';


//import routes
import userRouter from './routers/userRouter.js';

import errorHandle from './middlewares/errorHandle.js';
import createUserTable from './data/createUserTable.js';
import pushNotificationRouter from './routers/pushNotificationRouter.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 2712

//middlewares
app.use(express.json());
app.use(cors());

//use routes
app.use('/api', userRouter);

app.use('/api', pushNotificationRouter);


app.use(errorHandle);
//khai báo thư mục ảnh thành static

// create tables
createUserTable();

//start the server


//connect db
app.get("/", async (req, res)=>{
    const result = await pool.query('SELECT current_database()');
    res.send(`Connected to database: ${result.rows[0].current_database}`);
})
//server listening
app.listen(PORT, ()=>{
    console.log(`Server is running at:port ${PORT}`)
})
