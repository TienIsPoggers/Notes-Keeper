import express from 'express';
import dotenv from 'dotenv'
import notesRoutes from './routes/notesRoutes.js'
import cors from 'cors'
import { ConnectDB } from './config/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

ConnectDB();

app.use(cors({origin:"http://localhost:5173"}))
app.use(express.json());
app.use('/api/notes',notesRoutes)

app.listen(PORT,() => console.log("Server started with PORT: ",PORT))
