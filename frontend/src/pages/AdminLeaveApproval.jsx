import React, { useEffect, useState } from 'react';
import API from '../api/api';

const AdminLeaveApproval = () => {
    const [leaves, setLeaves] = useState([]);
    const [q, setQ] = useState(""); 
    const [status, setStatus] = useState(""); 
    const [leaveType, setLeaveType] = useState(""); 
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 10;

    const fetchAll = async () => {
        try {
            const res = await API.get(`/leaves/?page=${page}&limit=${limit}&q=${encodeURIComponent(q)}&status=${status}&leaveType=${leaveType}`);
            setLeaves(res.data.leaves);
            setTotalPages(Math.ceil(res.data.total / limit));
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchAll();
    }, [q, status, leaveType, page]);

    const updateStatus = async (id , newStatus) => {
        try {
            await API.patch(`/leaves/${id}/status`, { status: newStatus });
            setLeaves(prev => prev.map(l => l._id === id ? { ...l, status: newStatus } : l));
        } catch (error) {
            console.log(error);
        }
    };

    const handlePrev = () => {
        if (page > 1) setPage(prev => prev - 1);
    };

    const handleNext = () => {
        if (page < totalPages) setPage(prev => prev + 1);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-xl mb-4">All Leave Requests</h2>


            <div className="mb-4 flex flex-col md:flex-row gap-2">
                <input
                    value={q}
                    onChange={e => { setPage(1); setQ(e.target.value); }}
                    placeholder="Search employee name"
                    className="p-2 border rounded flex-1"
                />
                <select
                    value={status}
                    onChange={e => { setPage(1); setStatus(e.target.value); }}
                    className="p-2 border rounded"
                >
                    <option value="">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Cancelled">Cancelled</option>
                </select>
                <select
                    value={leaveType}
                    onChange={e => { setPage(1); setLeaveType(e.target.value); }}
                    className="p-2 border rounded"
                >
                    <option value="">All Types</option>
                    <option value="Casual">Casual</option>
                    <option value="Sick">Sick</option>
                    <option value="Paid">Paid</option>
                </select>
            </div>


            <div className="space-y-3">
                {leaves.map(l => (
                    <div key={l._id} className="bg-white p-3 rounded shadow flex justify-between items-center">
                        <div>
                            <div className="font-semibold">{l.leaveType} — {new Date(l.fromDate).toLocaleDateString()} to {new Date(l.toDate).toLocaleDateString()}</div>
                            <div className="text-sm">{l.reason}</div>
                            <div className="text-sm mt-1">Employee: {l.employee?.name} ({l.employee?.email})</div>
                            <div className="text-sm mt-1">Status: <strong>{l.status}</strong></div>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => updateStatus(l._id, "Approved")} className="px-3 py-1 rounded bg-green-500 text-white">Approve</button>
                            <button onClick={() => updateStatus(l._id, "Rejected")} className="px-3 py-1 rounded bg-red-500 text-white">Reject</button>
                        </div>
                    </div>
                ))}
            </div>


            <div className="flex justify-center items-center gap-4 mt-6">
                <button 
                    onClick={handlePrev} 
                    disabled={page === 1} 
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                >
                    Prev
                </button>
                <span>Page {page} of {totalPages}</span>
                <button 
                    onClick={handleNext} 
                    disabled={page === totalPages} 
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default AdminLeaveApproval;
