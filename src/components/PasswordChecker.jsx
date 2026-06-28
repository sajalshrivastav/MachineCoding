import { useState, useEffect } from "react";
export const PasswordChecker = () => {
  const [password, setPassword] = useState(null);
  const [strength, setStrength] = useState("weak");

  const checkStrength = (val) => {
    if (val.length < 6) {
      return "weak";
    }

    const hasNumber = /\d/.test(val);
    if (val.length >= 6 && hasNumber) {
      const upperCase = /[A-Z]/.test(val);
      const hasSpecial = /[!@#$%^&*()<>,.?:{}|]/.test(val);

      if (val.length >= 8 && hasSpecial && upperCase) {
        return "strong";
      }
      return "medium";
    }
    return "weak";
  };
  const handleChange = (e) => {
    const val = e.target.value;
    setPassword(val);
    setStrength(checkStrength(val));
  };

  return (
    <div>
      <h2>Password Strength Checker</h2>
      <input
        type="password"
        value={password}
        onChange={handleChange}
        placeholder="Enter Password"
      />
      <p>
        Strength: <strong>{strength}</strong>{" "}
      </p>
    </div>
  );
};
