import mongoose from "mongoose";

const collegeSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        age: {
            type: Number,
            required: true,
            min: 0
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            validate: {
                validator(email) {
                    const atIndex = email.indexOf("@");
                    if (atIndex <= 0 || atIndex !== email.lastIndexOf("@")) {
                        return false;
                    }

                    const dotIndex = email.indexOf(".", atIndex + 1);
                    return dotIndex > atIndex + 1
                        && dotIndex < email.length - 1
                        && !email.includes(" ");
                },
                message: "Invalid email address"
            }
        },
        role: {
            type: String,
            required: true,
            enum: ["student", "faculty"]
        }
    },
    { timestamps: true }
);

const College = mongoose.model("College", collegeSchema);

export default College;