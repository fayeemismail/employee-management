import React, { useEffect, useState } from 'react'
import API from '../api/api';

const AdminDashboard = () => {
    const [summary, setSummary] = useState(null);

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const res = await API.get('/leaves?page=1&limit=10');
                const leaves = res.data.leaves;
                const total = res.data.total;
                const Approved = leaves.filter(l => l.status == 'Approved').length;
                const Pending = leaves.filter(l => l.status == 'Pending').length;
                const Rejected = leaves.filter(l => l.status == 'Rejected').length;
                setSummary({ total, Approved, Pending, Rejected })
            } catch (error) {
                console.log(error);
            }
        };
        fetchAll();
    }, [])


    return (
        <div className="max-w-3xl mx-auto">
            <h2 className="text-xl mb-4">Admin Dashboard</h2>
            {summary ? (
                <div className="grid grid-cols-4 gap-4">
                    <div className="p-4 bg-white shadow rounded">Total <div className="text-2xl">{summary.total}</div></div>
                    <div className="p-4 bg-white shadow rounded">Approved <div className="text-2xl">{summary.Approved}</div></div>
                    <div className="p-4 bg-white shadow rounded">Pending <div className="text-2xl">{summary.Pending}</div></div>
                    <div className="p-4 bg-white shadow rounded">Rejected <div className="text-2xl">{summary.Rejected}</div></div>
                </div>
            ) : (<div>Loading...</div>)}
        </div>
    );
}

export default AdminDashboard