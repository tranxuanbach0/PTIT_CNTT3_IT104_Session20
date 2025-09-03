import React, { useState, useEffect } from "react";

export default function PageTitle() {
  const [title, setTitle] = useState("");

  useEffect(() => {
    document.title = title ? title : "Chào mừng bạn đến với ứng dụng!";
  }, [title]);

  return (
    <div style={{ margin: 20, fontFamily: "Arial" }}>
      <h3>Nhập tiêu đề cho trang</h3>
      <input
        type="text"
        placeholder="Nhập tiêu đề..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: "5px", width: "250px" }}
      />
      <p style={{ marginTop: 10 }}>
        Tiêu đề hiện tại: <b>{title || "Chưa có tiêu đề"}</b>
      </p>
    </div>
  );
}
