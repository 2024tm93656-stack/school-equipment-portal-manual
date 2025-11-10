import React, { useEffect, useState } from "react";

export default function EquipmentList() {
  const [equipment, setEquipment] = useState([]);

  useEffect(() => {
    fetch("/api/equipment")
      .then((res) => res.json())
      .then(setEquipment)
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h3>Available Equipment</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Condition</th>
            <th>Available Qty</th>
          </tr>
        </thead>
        <tbody>
          {equipment.map((item) => (
            <tr key={item._id}>
              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>{item.condition}</td>
              <td>{item.availableQty}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
