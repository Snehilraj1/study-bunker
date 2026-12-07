import { useState, useEffect, useRef } from "react";
import { Check, X } from 'lucide-react';


function Note({id , text, color, isfocused, setFocusedid, handleUpdateNote, onDelete}){
    const textareaRef = useRef(null)
    useEffect(() => {
        if (isfocused && textareaRef.current) {
        textareaRef.current.focus();
        }
    }, [isfocused]);

    return (
        <div className="bg-amber-300 text-slate-900 rounded-xl p-3 flex flex-col gap-3">
            {isfocused ? 
            <div className="flex justify-between" onMouseDown={(e) => e.preventDefault()}>
            <button onClick={() => onDelete(id)} className="h-4 w-4"><X /></button>
            </div>
            : null} 
            <textarea value={text} ref={textareaRef} onFocus={() => setFocusedid(id)} onBlur={() => setFocusedid(null)} 
            onChange={(e) => handleUpdateNote(id, e.target.value)}
            className="focus:outline-none" placeholder="Type a note..."/>
        </div>
    )
}
export function Noteboard(){
    const [notes, setNotes] = useState([]); 
    const [focusedid, setFocusedid] = useState(null);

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
    return (
        <div>
            <span className="text-white font-bold text-lg shrink-0">Sticky Note Board</span>
            <div>
                {notes.map((note) => <Note key={note.id} id={note.id} text={note.text} color={note.color} 
                isfocused={note.id === focusedid ? true : false}
                setFocusedid={setFocusedid}
                handleUpdateNote={handleUpdateNote}
                onDelete={handleDeleteNote}/>)}
            </div>
            <footer>
                <button onClick={handleCreateNote}>Create Note</button>
            </footer>
        </div>
    )
}