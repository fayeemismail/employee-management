import mongoose, { model, Schema } from "mongoose";


const LeaveSchema = new Schema({
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    leaveType: { type: String, enum: ['Sick', 'Casual', 'Paid'], required: true },
    fromDate: { type: Date, required: true },
    toDate: { type: Date, required: true },
    reason: { type: String },
    status: { type: String, enum: [ "Pending", 'Approved', 'Cancelled', 'Rejected' ], default: 'Pending' },
    cancelled: { type: Boolean, default: false }
}, {
    timestamps: true
});

const leaveModel = model("Leave", LeaveSchema);
export default leaveModel