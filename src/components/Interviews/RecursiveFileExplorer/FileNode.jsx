// FileNode.js — recursive component (your code, unchanged)
import React, { useState } from "react";

const FileNode = ({ node, onAdd, onToggle }) => {
  const [showInput, setShowInput] = useState(null);
  const [inputName, setInputName] = useState("");

  const handleAdd = () => {
    if (inputName.trim()) {
      onAdd(node.id, inputName, showInput);
      setInputName("");
      setShowInput(null);
    }
  };

  return (
    <div style={{ paddingLeft: 20 }}>
      <div>
        {node?.type === "folder" ? (
          <>
            <span
              onClick={() => onToggle(node?.id)}
              style={{ cursor: "pointer" }}
            >
              {node?.isOpen ? "📂" : "📁"} {node?.name}
            </span>
            <button
              onClick={() => setShowInput("file")}
              style={{ marginLeft: 8, fontSize: 11 }}
            >
              + File
            </button>
            <button
              onClick={() => setShowInput("folder")}
              style={{ marginLeft: 4, fontSize: 11 }}
            >
              + Folder
            </button>
          </>
        ) : (
          <>📄 {node?.name}</>
        )}

        {showInput && (
          <div style={{ marginTop: 5 }}>
            <input
              type="text"
              placeholder={`Enter ${showInput} name`}
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()} // ✅ Enter key support
              autoFocus
            />
            <button onClick={handleAdd}>Add</button>
            <button onClick={() => setShowInput(null)}>Cancel</button>
          </div>
        )}
      </div>

      {/* ✅ Recursion — renders children only when folder is open */}
      {node?.isOpen &&
        node?.children?.map((child) => (
          <FileNode
            key={child.id}
            node={child}
            onAdd={onAdd}
            onToggle={onToggle}
          />
        ))}
    </div>
  );
};

export default FileNode;