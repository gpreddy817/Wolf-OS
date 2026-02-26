import React, { useState, useEffect } from "react";
import BaseApp from "./BaseApp";

const Notes = (props) => {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");

  // Load saved notes from localStorage on mount
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(savedNotes);
  }, []);

  // Save notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (newNote.trim() === "") return;
    setNotes([newNote, ...notes]);
    setNewNote("");
  };

  const deleteNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  return (
    <BaseApp
      {...props}
      title="Notes"
      icon="/images/icons/notes.png"
    >
      <div className="w-full h-full flex flex-col bg-gray-900 text-gray-200 p-4">
        
        {/* Input */}
        <div className="flex mb-4">
          <input
            type="text"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Type a note..."
            className="flex-1 p-2 rounded-l bg-gray-800 border border-gray-700 text-gray-200 focus:outline-none"
            onKeyDown={(e) => e.key === "Enter" && addNote()}
          />
          <button
            onClick={addNote}
            className="px-4 bg-green-500 hover:bg-green-600 rounded-r text-black font-semibold"
          >
            Add
          </button>
        </div>

        {/* Notes List */}
        <div className="flex-1 overflow-y-auto">
          {notes.length === 0 && (
            <div className="text-center text-gray-500 mt-8">
              No notes yet. Add one above!
            </div>
          )}
          {notes.map((note, index) => (
            <div
              key={index}
              className="flex justify-between items-center mb-2 p-2 bg-gray-800 rounded"
            >
              <span>{note}</span>
              <button
                onClick={() => deleteNote(index)}
                className="text-red-500 hover:text-red-600 font-bold"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </BaseApp>
  );
};

export default Notes;
