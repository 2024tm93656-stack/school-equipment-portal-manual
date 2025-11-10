import React, { useState } from "react";
import EquipmentList from "./components/EquipmentList.jsx";
import RequestForm from "./components/RequestForm.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";

export default function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (data.token) {
      setUser(data);
      setToken(data.token);
      alert("Login successful!");
    } else {
      alert(data.message || "Login failed");
    }
  };

  const logout = () => {
    setUser(null);
    setToken("");
  };

  if (!user)
    return (
      <div style={{ padding: "2rem" }}>
        <h2>School Equipment Portal - Login</h2>
        <form onSubmit={handleLogin}>
          <input name="email" placeholder="Email" required />
          <input name="password" type="password" placeholder="Password" required />
          <button type="submit">Login</button>
        </form>
        <p>Try: admin@school.com / admin123</p>
      </div>
    );

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Welcome, {user.name}</h2>
      <button onClick={logout}>Logout</button>
      {user.role === "admin" ? (
        <AdminPanel token={token} />
      ) : (
        <>
          <RequestForm token={token} user={user} />
          <EquipmentList />
        </>
      )}
    </div>
  );
}
