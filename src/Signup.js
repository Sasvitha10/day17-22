import React, { useState } from "react";

export function Signup() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Required field validation
    if (!name || !username || !password || !confirmPassword) {
      alert("Please fill all required fields");
      return;
    }

    // Password validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/;

    if (!passwordRegex.test(password)) {
      alert(
        "Password must contain:\n" +
        "- 8 to 15 characters\n" +
        "- One uppercase letter\n" +
        "- One lowercase letter\n" +
        "- One number\n" +
        "- One special character"
      );
      return;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Signup Successful");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Sign Up</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Phone Number (Optional)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Username *"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Password *"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Confirm Password *"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <br /><br />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

