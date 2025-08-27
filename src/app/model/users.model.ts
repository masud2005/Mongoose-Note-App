import { Model, model, Schema } from "mongoose";
import { IAddress, IUser, UserInstanceMethods, UserStaticMethods } from "../interfaces/user.interface";
import validator from 'validator';
import bcrypt from 'bcryptjs';
import { Note } from "./notes.model";

const addressSchema = new Schema<IAddress>({
    city: String,
    street: String,
    zip: Number
}, {
    _id: false
})

const userSchema = new Schema<IUser, UserStaticMethods, UserInstanceMethods>({
    firstName: {
        type: String,
        required: true,
        trim: true,
        minLength: 3,
        maxLength: 10
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        unique: true,
        lowercase: true,
        required: true,
        trim: true,
        // custom validators
        // validate: {
        //     validator: function (value) {
        //         return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        //     },
        //     // approach 1
        //     // message: function (props) {
        //     //     return `Email ${props.value} is not valid.`
        //     // }
        //     // approach 2
        //     message: props => `Email ${props.value} is not valid.`
        // }

        // npm package
        validate: [validator.isEmail, "Invalid email {VALUE}"]
    },
    age: {
        type: Number,
        required: true,
        min: [18, "Minimum age is 18, got {VALUE}"],
        max: [50, "Maximum age is 50, got {VALUE}"]
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
    address: {
        type: addressSchema
    }
}, {
    versionKey: false,
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
})

// instance method
userSchema.method("hashPassword", async function (plainPassword: string) {
    const password = await bcrypt.hash(plainPassword, 10)
    return password
})

// static method
userSchema.static("hashPassword", async function (plainPassword: string) {
    const password = await bcrypt.hash(plainPassword, 10)
    return password
})

// document middleware
userSchema.pre("save", async function (next) {
    this.password = await bcrypt.hash(this.password, 10);
    // console.log(this);
    next()
})
userSchema.post("save", function (doc, next) {
    console.log(`${doc.email} has been saved`);
    next();
})


//Query Middlware 
userSchema.post("findOneAndDelete", async function (doc, next) {
    if (doc) {
        console.log(doc);
        await Note.deleteMany({ user: doc._id })
    }
    next()
})
userSchema.pre("find", function (next) {
    console.log("Inside pre fine hook");
    next();
})

// Virtual type
userSchema.virtual("fullName").get(function(){
    return `${this.firstName} ${this.lastName}`;
})

export const User = model<IUser, UserStaticMethods>("User", userSchema);