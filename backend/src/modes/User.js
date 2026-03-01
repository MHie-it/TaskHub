import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        userName: {
            type: String,
            required: true,
            unique: true,
        },

        fullName: {
            type: String,
            required: true,
        },

        avatar: {
            type: String,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },

        pass: {
            type: String,
            required: true,
            trim: true,
        },

        phoneNumber: {
            type: String,
            required: true,
            unique: true,
            match: [/^(0|\+84)[0-9]{9}$/, 'Số điện thoại không hợp lệ'],
        },

        isActive: {
            type: Boolean,
            default: true,
        },

        role: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Role',
            required: true,
        },
    },

    {
        timestamps: true,
    },
);

const User = mongoose.model("User", userSchema);

export default User;