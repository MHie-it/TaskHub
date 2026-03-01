import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
    {
        taskName: {
            type: String,
            required: true,
        },

        description: {
            type: String,
        },

        status: {
            type: String,
            enum: ["to_do", "in_progress", "done"],
            default: "to_do",
        },

        project: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Project',
            required: true,
        },

        tag: [{
            userId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
            },

            joinDate: {
                type: Date,
                default: Date.now,
            },
        }],


    },

    {
        timeStamps: true,
    },
);

const Task = mongoose.model("Task", taskSchema);

export default Task;
