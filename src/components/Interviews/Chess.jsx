
export default function ChessBoard() {
  return (
    <div>
      {Array.from({ length: 8 }).map((_, row) => (
        <div key={row} style={{ display: "flex" }}>
          {Array.from({ length: 8 }).map((_, col) => (
            <div
              key={col}
              style={{
                width: 50,
                height: 50,
                border: "1px solid #333",
                background: (row + col) % 2 ? "white" : "black",
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}