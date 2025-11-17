import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api/api';

const ApplyLeave = () => {
    const { id } = useParams(); 
    const [leaveType, setLeaveType] = useState('Casual');
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [reason, setReason] = useState('');
    const [msg, setMsg] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            const fetchLeave = async () => {
                try {
                    const res = await API.get(`/leaves/${id}`);
                    const leave = res.data;
                    setLeaveType(leave.leaveType);
                    setFromDate(leave.fromDate.split('T')[0]);
                    setToDate(leave.toDate.split('T')[0]);
                    setReason(leave.reason);
                } catch (error) {
                    console.log(error);
                }
            };
            fetchLeave();
        }
    }, [id]);

    const submit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                await API.put(`/leaves/${id}`, { leaveType, fromDate, toDate, reason });
                setMsg("Leave updated successfully");
            } else {
                await API.post('/leaves/apply', { leaveType, fromDate, toDate, reason });
                setMsg("Leave applied successfully");
            }
            setTimeout(() => navigate('/employee/leaves'), 800);
        } catch (error) {
            setMsg(error.response?.data?.message || "Error occurred");
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-lg mb-3">{id ? "Edit Leave" : "Apply for Leave"}</h2>
            {msg && <div className="mb-2 text-green-600">{msg}</div>}
            <form onSubmit={submit} className="space-y-3">
                <select value={leaveType} onChange={e => setLeaveType(e.target.value)} className="w-full p-2 border rounded">
                    <option>Casual</option>
                    <option>Sick</option>
                    <option>Paid</option>
                </select>
                <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} className="w-full p-2 border rounded" />
                <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} className="w-full p-2 border rounded" />
                <textarea value={reason} onChange={e => setReason(e.target.value)} placeholder="Reason" className="w-full p-2 border rounded" />
                <button type="submit" className="w-full p-2 bg-blue-600 text-white rounded">{id ? "Update" : "Apply"}</button>
            </form>
        </div>
    );
};

export default ApplyLeave;
