import React, { useEffect, useState } from "react";

export default function AdminPanel({ token }) {
  const [loans, setLoans] = useState([]);

  const loadLoans = async () => {
    const res = await fetch("/api/loans");
    const data = await res.json();
    setLoans(data);
  };

  const updateStatus = async (id, action) => {
    await fetch(`/api/loans/${id}/${action}`, {
      method: "PUT",
      headers: { Authorization: token },
    });
    loadLoans();
  };

  useEffect(() => {
    loadLoans();
  }, []);

  return (
    <div>
      <h3>Admin Panel - Manage Loans</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>User</th>
            <th>Equipment</th>
            <th>Qty</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {loans.map((loan) => (
            <tr key={loan._id}>
              <td>{loan.user?.name}</td>
              <td>{loan.equipment?.name}</td>
              <td>{loan.quantity}</td>
              <td>{loan.status}</td>
              <td>
                {loan.status === "pending" && (
                  <>
                    <button onClick={() => updateStatus(loan._id, "approve")}>Approve</button>
                    <button onClick={() => updateStatus(loan._id, "reject")}>Reject</button>
                  </>
                )}
                {loan.status === "approved" && (
                  <button onClick={() => updateStatus(loan._id, "return")}>Mark Returned</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
