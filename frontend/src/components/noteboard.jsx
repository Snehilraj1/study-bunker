import { useState, useEffect, useRef } from "react";
import { Trash, X } from 'lucide-react';


function Note({id , text, color, isfocused, setFocusedid, handleUpdateNote, onDelete}){
    const textareaRef = useRef(null)
    useEffect(() => {
        if (isfocused && textareaRef.current) {
        textareaRef.current.focus();
        }
    }, [isfocused]);

    const colorlist = {yellow: 'bg-amber-300', green: 'bg-emerald-300', cyan: 'bg-cyan-300'}

    return (
        <div className={`text-slate-900 rounded-xl p-3 flex flex-col gap-3 ${colorlist[color]}`}>
            {isfocused ? 
            <div className="flex justify-between" onMouseDown={(e) => e.preventDefault()}>
            <button onClick={() => onDelete(id)} className="hover:text-rose-800 hover:bg-slate-900/15"><Trash size={14}/></button>
            </div>
            : null} 
            <textarea value={text} ref={textareaRef} onFocus={() => setFocusedid(id)} onBlur={() => setFocusedid(null)} 
            onChange={(e) => handleUpdateNote(id, e.target.value)}
            className="focus:outline-none resize-none" placeholder="Write a note..."/>
        </div>
    )
}
export function Noteboard(){
    const [notes, setNotes] = useState( () => {
        const saved = localStorage.getItem('studyBunker_notes'); 
        return saved ? JSON.parse(saved) : []}
    ); 
    const [focusedid, setFocusedid] = useState(null);

    useEffect(
        () => {localStorage.setItem('studyBunker_notes', JSON.stringify(notes))}
    , [notes]);

    function handleCreateNote(){
        const newid = crypto.randomUUID();
        const newnote = {'id': newid, 'text': "", 'color': 'yellow'}

        setNotes([newnote, ...notes]);
        setFocusedid(newid); 
    }

    function handleUpdateNote(id, newText){
        setNotes((prev) => prev.map((note) => note.id === id ? {...note, text: newText} : note))
    }

    function handleDeleteNote(id){
        setNotes((prev) => prev.filter((note) => note.id !== id ? note : null))
    }

    function handleColorChange(color) {
        setNotes((prev) =>
        prev.map((note) => (note.id === focusedid ? { ...note, color } : note))
  );
}
    return (
        <div className="flex flex-col h-full min-h-0">
            <span className="text-white font-bold text-lg shrink-0">Sticky Note Board</span>

            <div className="bunker-scroll flex-1 overflow-y-auto min-h-0 grid grid-cols-2 auto-rows-max gap-3 my-2 pr-1">
                {notes.map((note) => (
                <Note
                    key={note.id}
                    id={note.id}
                    text={note.text}
                    color={note.color}
                    isfocused={note.id === focusedid}
                    setFocusedid={setFocusedid}
                    handleUpdateNote={handleUpdateNote}
                    onDelete={handleDeleteNote}
                />
                ))}
            </div>

            <footer className="shrink-0 flex items-center justify-between pt-2 border-t border-slate-800/80">
                <button
                type="button"
                onClick={() => handleCreateNote("yellow")}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 cursor-pointer"
                >
                + New Sticky Note
                </button>

                <div className="flex items-center gap-2" onMouseDown={(e) => e.preventDefault()}>
                    {focusedid ? <>
                <button
                    type="button"
                    onClick={() => handleColorChange("yellow")}
                    className="w-4 h-4 rounded-full bg-amber-300 cursor-pointer hover:scale-110 transition-transform"
                    title="Yellow Note"
                />
                <button
                    type="button"
                    onClick={() => handleColorChange("green")}
                    className="w-4 h-4 rounded-full bg-emerald-300 cursor-pointer hover:scale-110 transition-transform"
                    title="Green Note"
                />
                <button
                    type="button"
                    onClick={() => handleColorChange("cyan")}
                    className="w-4 h-4 rounded-full bg-cyan-300 cursor-pointer hover:scale-110 transition-transform"
                    title="Cyan Note"
                />
                </>
                    : null }
                </div>
            </footer>
            </div>
    )
}