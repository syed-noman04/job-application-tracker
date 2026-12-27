import { useState, useEffect } from "react";

const pad = (n) => String(n).padStart(2, "0");
const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function loadNotes() {
  try {
    return JSON.parse(localStorage.getItem("calendar-notes")) || {};
  } catch {
    return {};
  }
}

const styles = `
   .cal { width: 100%; max-width: 800px; min-width: 0; box-sizing: border-box;
       margin: 24px auto; padding: 20px; font-family: system-ui, sans-serif;
       background: white; color: #1f2937; border: 1px solid #d1d5db; border-radius: 16px; }
  .cal button { border: 1px solid #d1d5db; border-radius: 10px; background: white; color: inherit; padding: 6px 10px; cursor: pointer; }
  .cal button:hover { border-color: #0f766e; }
  .cal button:focus-visible { outline: 2px solid #0f766e; outline-offset: 2px; }
  .cal textarea { width: 100%; min-height: 120px; box-sizing: border-box; padding: 12px; font: inherit;
                  color: inherit; background: white; border: 2px solid #99b8b4; border-radius: 12px; }
  .cal textarea:focus { outline: 3px solid #5eead4; border-color: #0f766e; }
`;

export default function Calendar() {
  const [notes, setNotes] = useState(loadNotes);
  const [selected, setSelected] = useState(new Date());
  const [view, setView] = useState(new Date());

  useEffect(() => {
    try {
      localStorage.setItem("calendar-notes", JSON.stringify(notes));
    } catch {
      console.error("Couldn't save notes");
    }
  }, [notes]);

  const year = view.getFullYear();
  const month = view.getMonth();
  const blanks = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const selectedKey = toKey(selected);
  const move = (step) => setView(new Date(year, month + step, 1));

  return (
    <div className="cal">
      <style>{styles}</style>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button onClick={() => move(-1)}>Previous</button>
        <h2>{view.toLocaleDateString("en", { month: "long", year: "numeric" })}</h2>
        <button onClick={() => move(1)}>Next</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <strong key={d} style={{ textAlign: "center" }}>{d}</strong>
        ))}
        {Array.from({ length: blanks }, (_, i) => <span key={"blank" + i} />)}
        {Array.from({ length: days }, (_, i) => {
          const date = new Date(year, month, i + 1);
          const key = toKey(date);
          return (
            <button
              key={key}
              onClick={() => setSelected(date)}
              style={{
                minHeight: 56,
                minWidth: 0,
                border: key === toKey(new Date()) ? "2px solid #0f766e" : undefined,
                background: key === selectedKey ? "#ccfbf1" : undefined,
              }}
            >
              {i + 1}
              <div style={{ fontSize: 11, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
                {notes[key]}
              </div>
            </button>
          );
        })}
      </div>

      <h3>Note for {selected.toDateString()}</h3>
      <textarea
        value={notes[selectedKey] || ""}
        onChange={(e) => setNotes({ ...notes, [selectedKey]: e.target.value })}
        placeholder="Write a note for this date"
      />
    </div>
  );
}