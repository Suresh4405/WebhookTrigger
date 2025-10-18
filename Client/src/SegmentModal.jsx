import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const ALL_OPTIONS = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

export default function SegmentModal({ onClose }) {
  const [segmentName, setSegmentName] = useState("");
  const [mainSelect, setMainSelect] = useState("");
  const [schemaRows, setSchemaRows] = useState([]);
  const [status, setStatus] = useState(null);

  const selectedValues = schemaRows.map((r) => r.value).filter(Boolean);
  const availableForMain = ALL_OPTIONS.filter(
    (o) => !selectedValues.includes(o.value)
  );

  const handleAddSchema = (e) => {
    e.preventDefault();
    if (!mainSelect) return;
    const id = Date.now();
    setSchemaRows([...schemaRows, { id, value: mainSelect }]);
    setMainSelect("");
  };

  const removeSchemaRow = (id) => {
    setSchemaRows(schemaRows.filter((r) => r.id !== id));
  };

  const changeSchemaRow = (id, val) => {
    setSchemaRows(
      schemaRows.map((r) => (r.id === id ? { ...r, value: val } : r))
    );
  };

  const buildPayloadSchema = () =>
    schemaRows.map((r) => {
      const opt = ALL_OPTIONS.find((o) => o.value === r.value);
      return { [r.value]: opt?.label || r.value };
    });

  const handleSaveSegment = async () => {
    if (!segmentName.trim() || schemaRows.length === 0) {
      setStatus({ type: "error", text: "Enter name and add at least one schema." });
      return;
    }

    const payload = {
      segment_name: segmentName.trim(),
      schema: buildPayloadSchema(),
    };

    try {
      setStatus({ type: "info", text: "Saving..." });
      await axios.post("http://localhost:4000/send-segment", payload);
      setStatus({ type: "success", text: "Segment saved successfully!" });
    } catch (e) {
      console.error(e);
      setStatus({ type: "error", text: "Failed to save segment." });
    }
  };

  useEffect(() => {
    if (status && status.type !== "error") {
      const timer = setTimeout(() => setStatus(null), 2500);
      return () => clearTimeout(timer);
    }
  }, [status]);

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <span>Saving Segment</span>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <label>Enter the Name of the Segment</label>
          <input
            type="text"
            placeholder="Name of the segment"
            value={segmentName}
            onChange={(e) => setSegmentName(e.target.value)}
          />

          <p className="sub-text">
            To save your segment, you need to add the schemas to build the query
          </p>

          <div className="traits">
            <span><span className="dot user"></span> User Traits</span>
            <span><span className="dot group"></span> Group Traits</span>
          </div>

          <div className="schema-box">
            {schemaRows.map((r) => (
              <div className="schema-row" key={r.id}>
                <select
                  className="schema-select"
                  value={r.value}
                  onChange={(e) => changeSchemaRow(r.id, e.target.value)}
                >
                  <option value="">-- Select schema --</option>
                  {ALL_OPTIONS.filter(
                    (o) => !selectedValues.includes(o.value) || o.value === r.value
                  ).map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <button
                  className="remove-btn"
                  title="Remove"
                  onClick={() => removeSchemaRow(r.id)}
                >
                  –
                </button>
              </div>
            ))}

            <div className="schema-row">
              <select
                className="schema-select"
                value={mainSelect}
                onChange={(e) => setMainSelect(e.target.value)}
              >
                <option value="">Add schema to segment</option>
                {availableForMain.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <a href="#add" className="add-link" onClick={handleAddSchema}>
            + Add new schema
          </a>

          {status && (
            <div className={`status ${status.type}`}>{status.text}</div>
          )}
        </div>

        <div className="modal-footer">
          <button className="save-segment-btn" onClick={handleSaveSegment}>
            Save the Segment
          </button>
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
