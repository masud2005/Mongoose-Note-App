import { model, Schema } from "mongoose";
import { INotes } from "../interfaces/notes.interface";

// Schema Design
const noteSchema = new Schema<INotes>({
    title: { type: String, required: true },
    content: { type: String, default: "", trim: true },
    category: {
        type: String,
        enum: ["personal", "work", "study", "other"],
        default: "personal"
    },
    pinned: {
        type: Boolean,
        default: false
    },
    tags: {
        label: {
            type: String,
            required: true
        },
        color: {
            type: String,
            default: "gray"
        }
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {
    versionKey: false,
    timestamps: true
})

// Model
export const Note = model("Note", noteSchema);