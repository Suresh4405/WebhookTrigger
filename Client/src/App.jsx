import React, { useState } from "react";
import SegmentModal from "./SegmentModal";
import { Button } from "antd";
import "antd/dist/reset.css";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#f7f8fa",
      }}
    >
      <Button
        type="primary"
        style={{
          background: "#344ea1",
          borderColor: "#344ea1",
          padding: "12px 24px",
          fontWeight: 600,
        }}
        onClick={() => setOpen(true)}
      >
        Save segment
      </Button>

      {open && <SegmentModal onClose={() => setOpen(false)} />}
    </div>
  );
}
