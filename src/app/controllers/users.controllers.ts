import express, { Request, Response } from 'express'
import { User } from '../model/users.model';
import { z } from 'zod';
import bcrypt from "bcryptjs";

export const usersRoutes = express.Router();

const createUserZodSchema = z.object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.string(),
    age: z.number(),
    password: z.string(),
    role: z.string().optional()
})

// Create user
usersRoutes.post("/create-user", async (req: Request, res: Response) => {
    try {
        const body = req.body;
        // const zodBody = await createUserZodSchema.parseAsync(req.body);
        // console.log(zodBody);

        // const password = await bcrypt.hash(body.password, 10);
        // console.log(password);
        // body.password = password;

        // const user = await User.create(body);

        // //Built in and custom instance methods
        // const user = new User(body);
        // const password = await user.hashPassword(body.password);
        // user.password = password;
        // await user.save();

        // Build in and custom static methods
        // const password = await User.hashPassword(body.password)
        // console.log(password);
        // body.password = password

        const user = await User.create(body);

        res.status(201).json({
            status: true,
            message: "User created successfully",
            user
        })
    } catch (error: any) {
        res.status(400).json({
            status: false,
            message: error.message,
            error
        })
    }
})

// Get all user
usersRoutes.get("/", async (req: Request, res: Response) => {
    // const users = await User.find();

    //filtering
    const userEmail = req.query.email ? req.query.email : "";
    console.log(userEmail);
    let users = [];
    if (userEmail) {
        users = await User.find({ email: userEmail });
    } else {
        users = await User.find();
    }

    // Sorting
    // const users = await User.find().sort({"email": "asc"});
    // const users = await User.find().sort({"email": "ascending"});
    // const users = await User.find().sort({"email": "desc"});
    // const users = await User.find().sort({"email": "descending"});
    // const users = await User.find().sort({"email": 1});
    // const users = await User.find().sort({"email": -1});

    // Skipping
    // const users = await User.find().skip(4);

    // limiting
    // const users = await User.find().limit(4);

    res.status(200).json({
        success: true,
        message: "Fetch all users successfully",
        users
    })
})

// Get a single user
usersRoutes.get('/:userId', async (req: Request, res: Response) => {
    const userId = req.params.userId;
    const user = await User.findById(userId);

    res.status(201).json({
        success: true,
        message: "Fetch single user successfully",
        user
    })
})

// Update user
usersRoutes.post("/:userId", async (req: Request, res: Response) => {
    const userId = req.params.userId;
    const updatedData = req.body;

    const updatedUserInfo = await User.findByIdAndUpdate(userId, updatedData, { new: true })

    res.status(201).json({
        status: true,
        message: "User updated successfully",
        updatedUserInfo
    })
})

// Delete single user 
usersRoutes.delete('/:userId', async (req: Request, res: Response) => {
    const userId = req.params.userId;
    const user = await User.findByIdAndDelete(userId, { new: true });

    res.status(201).json({
        success: true,
        message: "Delete single user successfully",
        user
    })
})