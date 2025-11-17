import { model, Schema } from "mongoose";


const userSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, rquired: true },
    role: { type: String, enum:[ 'admin', 'employee' ], default: 'employee' }
}, {
    timestamps: true
});

const userModel = model('User', userSchema);
export default userModel