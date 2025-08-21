import { useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  // Load notes
  useEffect(() => {
    axios.get("http://localhost:5000/notes").then((res) => setNotes(res.data));
  }, []);

  const addNote = async () => {
    if (!note.trim()) return;

    const res = await axios.post("http://localhost:5000/notes", {
      content: note,
    });

    setNotes([res.data, ...notes]);
    setNote("");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Fullstack Todo App</h1>
      <div>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Enter a note"
        />
        <button onClick={addNote}>Add</button>
      </div>

      <ul>
        {notes.map((n) => (
          <li key={n.id}>{n.content}</li>
        ))}
      </ul>
    </div>
  );
}
