import "./styles.css";
import { useState, useEffect } from "react";
import { PasswordChecker } from "./components/PasswordChecker";

export default function App() {
  return (
    <div>
      <PasswordChecker />
    </div>
  );
}
