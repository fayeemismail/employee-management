// @ts-nocheck
import leaveModel from "../models/Leave.js";
import userModel from "../models/User.js";




export const applyleave = async (req, res) => {
    try {
        const { leaveType, fromDate, toDate, reason } = req.body;
        console.log(leaveType, fromDate, toDate)
        if (!leaveType || !fromDate || !toDate) return res.status(400).json({ message: "Missing fields" });

        const leave = await leaveModel.create({
            employee: req.user._id,
            leaveType,
            fromDate,
            toDate,
            status: 'Pending',
            reason
        });

        res.status(201).json(leave);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" })
    }
};

export const getMyLeaves = async(req, res) => {
    try {
        const leaves = await leaveModel.find({ employee: req.user._id }).sort({ createdAt: -1 });
        res.json(leaves)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const editLeave = async (req, res) => {
    try {
        const { id } = req.params;

        const leave = await leaveModel.findById(id);
        if (!leave) res.status(404).json({ message: "Leave not found" });

        if (!leave.employee.equals(req.user._id)) return res.status(403).json({ message: "Not allowed" });
        if (leave.status !== "Pending") return res.status(400).json({ message: "Can edit only Pending" });

        const updates = (({ leaveType, fromDate, toDate, reason }) => ({ leaveType, fromDate, toDate, reason }))(req.body);
        Object.assign(leave, updates);
        await leave.save();
        res.status(200).json(leave);

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" })
    }
};


export const cancelLeave = async (req, res) => {
  try {
    const { id } = req.params;
    const leave = await leaveModel.findById(id);
    if (!leave) return res.status(404).json({ message: "Not found" });
    if (!leave.employee.equals(req.user._id)) return res.status(403).json({ message: "Not allowed" });
    if (leave.status !== "Pending") return res.status(400).json({ message: "Can cancel only Pending" });

    leave.status = "Cancelled";
    leave.Cancelled = true;
    await leave.save();
    res.status(200).json({ message: "Cancelled", leave });
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Server error" });
  }
};


export const getMyLeave = async(req, res) => {
  try {
    const { id } = req.params;
    const leave = await leaveModel.findById(id);
    if(!leave) res.status(404).json({ message: "not found" });
    res.status(200).json(leave)

  } catch (error) {
    
  }
}



//admin side

export const adminGetAllLeaves = async (req, res) => {
  try {
    const { q, leaveType, status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (leaveType) filter.leaveType = leaveType;
    if (status) filter.status = status;
    if (q) {
      // search employee name
      const users = await userModel.find({ name: { $regex: q, $options: "i" } }).select("_id");
      filter.employee = { $in: users.map(u => u._id) };
    }

    const leaves = await leaveModel.find(filter)
      .populate("employee", "name email")
      .sort({ createdAt: -1 })
      .skip((page-1) * limit)
      .limit(Number(limit));

    const total = await leaveModel.countDocuments(filter);
    res.status(200).json({ leaves, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


export const adminUpdateStatus = async(req, res) => {
    try {
      console.log("hey")
        const {id} = req.params;
        console.log(id)
        const { status } = req.body;
        console.log(id)
        if(!["Pending", 'Approved', 'Cancelled', 'Rejected'].includes(status)) return res.status(400).json({ message: "Invalid status" });
        const leave = await leaveModel.findById(id).populate('employee', 'name email');
        if(!leave) return res.status(404).json({ message: "Not found" });
        leave.status = status;
        await leave.save();
        res.status(200).json(leave);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" })
    }
};


export const getTotalEmployees = async (req, res) => {
    try {
      console.log("hey")
        const totalEmployees = await userModel.countDocuments({});
        res.status(200).json({ totalEmployees });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};