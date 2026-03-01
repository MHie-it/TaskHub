import mongoose from 'mongoose';

const notifiSchema = new mongoose.Schema(
    {
        title: {
            type: String,
        },

        message: {
            type: String,
        },
    },

    {
        timestamps: true,
    },
);

const Notifi = mongoose.model("Notifi", notifiSchema);

export default Notifi;