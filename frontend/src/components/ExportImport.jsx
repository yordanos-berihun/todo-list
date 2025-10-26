import React, { useRef } from 'react';
import '../styles/ExportImport.css';

export default function ExportImport({ todos, setTodos, resetForm }) {
  const fileInputRef = useRef();

  // EXPORT to JSON
  function exportTodos() {
    const dataStr = JSON.stringify(todos, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "todos-backup.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // IMPORT from JSON
  function importTodos(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const imported = JSON.parse(e.target.result);
        if (!Array.isArray(imported) || !imported.length || !imported[0].text)
          throw new Error("Invalid format");
        setTodos(imported);
        // Optionally reset form
        if (resetForm) resetForm();
        alert("Todos imported successfully!");
      } catch {
        alert("Invalid or corrupted file. Could not import todos.");
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className="export-import-bar">
      <button onClick={exportTodos} className="export-import-btn">Export Todos</button>
      <label className="export-import-btn" style={{ cursor: "pointer" }}>
        Import Todos
        <input
          type="file"
          accept=".json"
          style={{ display: "none" }}
          ref={fileInputRef}
          onChange={importTodos}
        />
      </label>
    </div>
  );
}
