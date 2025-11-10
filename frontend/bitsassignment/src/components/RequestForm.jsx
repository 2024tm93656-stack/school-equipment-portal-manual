import React, { useState, useEffect } from "react";

export default function RequestForm({ token, user }) {
  const [equipment, setEquipment] = useState([]);
  const [selected, setSelected] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch("/api/equipment")
      .then((res) => res.json())
      .then(setEquipment);
  }, []);

  const handleRequest = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/loans", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({
        userId: user.userId,
        equipmentId: selected,
        quantity,
      }),
    });
    const data = await res.json();
    alert(data.message || "Loan request submitted!");
  };

  return (
    <div>
      <h3>Request Equipment Loan</h3>
      <form onSubmit={handleRequest}>
        <select onChange={(e) => setSelected(e.target.value)} required>
          <option value="">Select Equipment</option>
          {equipment.map((eq) => (
            <option key={eq._id} value={eq._id}>
              {eq.name}
            </option>
          ))}
        </select>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
        <button type="submit">Submit Request</button>
      </form>
    </div>
  );
}
