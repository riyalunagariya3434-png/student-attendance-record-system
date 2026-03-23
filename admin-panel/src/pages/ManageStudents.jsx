import React, { useState, useEffect, useCallback } from 'react'; // Added useEffect & useCallback
import axios from 'axios';

const ManageStudents = () => {
    const [rollNo, setRollNo] = useState('');
    const [fullName, setFullName] = useState('');
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false); // Used in handleAddStudent
    const [removedRolls, setRemovedRolls] = useState([]);

    // 1. Logic to fetch and merge students
    // useCallback ensures the function doesn't change on every render
    const fetchStudents = useCallback(async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/admin/students');
            const dbStudents = res.data;

            const firstNames = ["Aarav", "Ishani", "Vihaan", "Aditi", "Arjun", "Saanvi", "Rohan", "Ananya"];
            const lastNames = ["Sharma", "Verma", "Gupta", "Patel", "Singh", "Reddy", "Mishra", "Kumar"];
            
            let staticList = Array.from({ length: 50 }, (_, i) => ({
                rollNo: 101 + i,
                name: `${firstNames[i % 8]} ${lastNames[i % 8]}`,
                isStatic: true
            }));

            let combinedList = [...staticList, ...dbStudents.filter(s => s.rollNo > 150)];

            // Filter out locally removed rolls
            const finalList = combinedList.filter(s => !removedRolls.includes(s.rollNo));

            finalList.sort((a, b) => a.rollNo - b.rollNo);
            setStudents(finalList);
        } catch (err) { 
            console.error("Failed to fetch students:", err); 
        }
    }, [removedRolls]); // Depend on removedRolls

    // useEffect is now used properly
    useEffect(() => {
        fetchStudents();
    }, [fetchStudents]);

    // 2. Handle Adding New Student (Defined properly for Line 71 error)
    const handleAddStudent = async (e) => {
        e.preventDefault();
        if (!rollNo || !fullName) return alert("Please fill all details!");

        setLoading(true); // Now used
        try {
            const res = await axios.post('http://localhost:5000/api/admin/students/add', {
                rollNo: Number(rollNo),
                name: fullName
            });
            alert("✅ " + res.data.message);
            setRollNo('');
            setFullName('');
            fetchStudents(); 
        } catch (err) {
            alert("❌ Error: " + (err.response?.data?.message || "Server Error"));
        } finally {
            setLoading(false); // Now used
        }
    };

    // 3. Handle Removing Student
    const handleRemoveStudent = async (rNo, isStatic) => {
        if (!window.confirm(`Are you sure you want to remove Roll No: ${rNo}?`)) return;

        if (isStatic) {
            setRemovedRolls(prev => [...prev, rNo]);
            alert("🗑️ Student removed from view.");
        } else {
            try {
                await axios.delete(`http://localhost:5000/api/admin/students/remove/${rNo}`);
                alert("🗑️ Student removed from database.");
                fetchStudents();
            } catch (err) {
                alert("❌ Failed to remove student.");
            }
        }
    };

    return (
        <div className="container mt-5">
            <div className="row">
                {/* Form Side */}
                <div className="col-md-5">
                    <div className="card shadow-sm border-0 p-4" style={{ borderRadius: '15px', background: '#f8f9fa' }}>
                        <h4 className="fw-bold mb-4 text-primary">Add New Student</h4>
                        <form onSubmit={handleAddStudent}>
                            <div className="mb-3">
                                <label className="form-label fw-bold">Roll Number</label>
                                <input type="number" className="form-control" value={rollNo} onChange={(e) => setRollNo(e.target.value)} placeholder="e.g. 151" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-bold">Full Name</label>
                                <input type="text" className="form-control" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="e.g. Rahul Sharma" />
                            </div>
                            <button className="btn btn-primary w-100 fw-bold" disabled={loading}>
                                {loading ? "Adding..." : "Create Account"}
                            </button>
                        </form>
                    </div>
                </div>

                {/* List Side */}
                <div className="col-md-7">
                    <div className="card shadow-sm border-0 p-4" style={{ borderRadius: '15px' }}>
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h4 className="fw-bold m-0 text-dark">Active Student List</h4>
                            <span className="badge bg-info">{students.length} Total</span>
                        </div>
                        <div className="table-responsive" style={{ maxHeight: '450px' }}>
                            <table className="table table-hover align-middle">
                                <thead>
                                    <tr>
                                        <th>Roll No</th>
                                        <th>Name</th>
                                        <th className="text-center">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students.map((s) => (
                                        <tr key={s.rollNo}>
                                            <td className="fw-bold">{s.rollNo}</td>
                                            <td>{s.name} {s.isStatic && <small className="text-muted">(Static)</small>}</td>
                                            <td className="text-center">
                                                <button className="btn btn-sm btn-outline-danger" onClick={() => handleRemoveStudent(s.rollNo, s.isStatic)}>
                                                    Remove
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageStudents;