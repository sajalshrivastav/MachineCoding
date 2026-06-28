import { useState, useEffect } from "react";
export default function LengthChecker() {
  const [lengthText, setLengthText] = useState("");
  const handleRuleEngine = (val) => {
    console.log("Raw input:", val);
    setLengthText(val);
  };
  useEffect(() => {
    console.log("Updated state:", lengthText);
  }, [lengthText]);
  return (
    <div className="App">
      <input
        type="text"
        value={lengthText}
        onChange={(e) => handleRuleEngine(e.target.value)}
      />
    </div>
  );
}
