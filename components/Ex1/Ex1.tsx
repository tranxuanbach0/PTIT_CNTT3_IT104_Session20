import React, { useState } from "react";

export default function App() {
  const [text, setText] = useState("");

  return (
    <div style={{ margin: "20px", fontFamily: "Arial" }}>
      <h3>Kiểm tra độ dài chuỗi nhập vào</h3>
      <input
        type="text"
        placeholder="Nhập vào đây"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "5px", width: "250px", marginBottom: "10px" }}
      />
      {text.length > 5 && (
        <p style={{ color: "red" }}>Chuỗi nhập vào dài hơn 5 ký tự!</p>
      )}
    </div>
  );
}
