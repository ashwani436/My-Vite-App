// data.js — initial tree structure
export const initialTree = {
  id: "1",
  name: "root",
  type: "folder",
  isOpen: true,
  children: [
    {
      id: "2",
      name: "src",
      type: "folder",
      isOpen: false,
      children: [
        { id: "3", name: "App.js",    type: "file", children: [] },
        { id: "4", name: "index.js",  type: "file", children: [] },
      ],
    },
    {
      id: "5",
      name: "public",
      type: "folder",
      isOpen: false,
      children: [
        { id: "6", name: "index.html", type: "file", children: [] },
      ],
    },
    { id: "7", name: "package.json", type: "file", children: [] },
  ],
};