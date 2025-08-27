import express, { Application, Request, Response } from 'express';
import { notesRoutes } from './app/controllers/notes.cotrollers';
import { usersRoutes } from './app/controllers/users.controllers';

const app: Application = express();

app.use(express.json());

app.use("/users", usersRoutes);
app.use("/notes", notesRoutes);

app.get('/', (req: Request, res: Response) => {
    res.send("Advanced Note Server is Running...");
})

export default app;