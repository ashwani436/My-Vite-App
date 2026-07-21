// App.js — tree state + helper functions live here
import React, { useState } from "react";
import FileNode from "./FileNode";
import { initialTree } from "./data";

// ✅ Recursively adds a new node inside the matching parent

const addNodeToTree = (tree, parentId, name, type) => {
  if (tree.id === parentId) {
    return {
      ...tree,
      isOpen: true,  // auto-open folder on add
      children: [
        ...tree.children,
        {
          id: Date.now().toString(),    // unique id
          name,
          type,
          isOpen: false,
          children: [],
        },
      ],
    };
  }

  return {
    ...tree,
    children: tree.children?.map((child) =>
      addNodeToTree(child, parentId, name, type)
    ),
  };
};

// ✅ Recursively toggles isOpen on matching node
const toggleNodeInTree = (tree, id) => {
  if (tree.id === id) {
    return { ...tree, isOpen: !tree.isOpen };
  }

  return {
    ...tree,
    children: tree.children?.map((child) => toggleNodeInTree(child, id)),
  };
};

export default function App() {
  const [tree, setTree] = useState(initialTree);

  const handleAdd = (parentId, name, type) => {
    setTree((prev) => addNodeToTree(prev, parentId, name, type));
  };

  const handleToggle = (id) => {
    setTree((prev) => toggleNodeInTree(prev, id));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#1e1e1e",
        padding: "40px",
        fontFamily: "monospace",
      }}
    >
      <h2 style={{ color: "#fff", marginBottom: "20px" }}>
        📁 File Explorer
      </h2>

      <div
        style={{
          backgroundColor: "#252526",
          borderRadius: "8px",
          padding: "20px",
          color: "#ccc",
          minWidth: "320px",
          display: "inline-block",
          boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
        }}
      >
        <FileNode
          node={tree}
          onAdd={handleAdd}
          onToggle={handleToggle}
        />
      </div>
    </div>
  );
}
```

---

## How it all connects
```
// App.js
//  └── holds entire tree in useState
//       ├── handleAdd   → addNodeToTree()   → recursively finds parent → spreads new child
//       └── handleToggle → toggleNodeInTree() → recursively finds node → flips isOpen

// FileNode.js (recursive)
//  └── renders itself
//       └── if folder + isOpen → maps children → renders <FileNode /> for each