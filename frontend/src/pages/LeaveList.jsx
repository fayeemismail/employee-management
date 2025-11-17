import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';
import API from '../api/api.js';

const LeaveList = () => {
    const [leaves, setLeaves] = useState([]);
    const navigate = useNavigate();
    const location = useLocation(); 

    const fetchLeaves = async () => {
        try {
            const res = await API.get('/leaves/me');
            setLeaves(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchLeaves();
    }, [location.key]); 

    const cancelLeave = async (id) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "Do you want to cancel this leave request?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, cancel it!",
            cancelButtonText: "No"
        });

        if (!result.isConfirmed) return;

        try {
            await API.delete(`/leaves/${id}`);
            setLeaves(prev => prev.filter(l => l._id !== id));

            Swal.fire({
                title: "Cancelled!",
                text: "Your leave request has been cancelled.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false
            });

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="max-w-3xl mx-auto">
            <h2 className="text-xl mb-4">My Leaves</h2>
            <button
                className="mb-4 p-2 bg-blue-600 text-white rounded"
                onClick={() => navigate('/employee/apply')}
            >
                Apply New Leave
            </button>
            <div className="space-y-3">
                {leaves.map(l => (
                    <div key={l._id} className="bg-white p-3 rounded shadow flex justify-between">
                        <div>
                            <div className="font-semibold">
                                {l.leaveType} — {new Date(l.fromDate).toLocaleDateString()} to {new Date(l.toDate).toLocaleDateString()}
                            </div>
                            <div className="text-sm">{l.reason}</div>
                            <div className="text-sm mt-1">Status: <strong>{l.status}</strong></div>
                        </div>
                        <div className="flex flex-col gap-2">
                            {l.status === "Pending" && (
                                <>
                                    <button
                                        onClick={() => cancelLeave(l._id)}
                                        className="text-red-600"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={() => navigate(`/employee/leaves/edit/${l._id}`)}
                                        className="text-blue-600"
                                    >
                                        Edit
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LeaveList;
