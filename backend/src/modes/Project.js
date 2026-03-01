import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
    {
        projectName: {
            type: String,
            required: true,
        },

        descriprtion: {
            type: String,
        },

        status: {
            type: String,
            enum: ["planning", "in_progress", "on_hold", "completed", "cancelled"],
            default: "planning",
        },

        member: [{
            userId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
            },

            roleId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Role',
            },
            
            joinDate: {
                type: Date,
                default: Date.now,
            }
        }],

        startDate: {
            type: Date,
            required: true,
        },

        finishDate: {
            type: Date,
            required: true,
        },

    },

    {
        timeStamps: true,
    },
);

const Project = mongoose.model("Project", projectSchema);

export default Project;