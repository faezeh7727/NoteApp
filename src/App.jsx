/** @format */

import { useReducer, useState } from "react";
import Addnewnote from "../component/Addnewnote";
import Notelist from "../component/notelist";
import Noteheader from "../component/noteheader";


//reducer function:

function notesreducer(state,{type,payload}) {
  
  switch (type) {
    case "addnewnote":{
      return [...state,payload]
    }
    case "deletenote":{
      return state.filter((item)=>item.id!==payload)
    }
    case "complete":{
      return state.map((note)=>note.id===payload? { ...note, completed: !note.completed } : note)
    }
    default:throw new Error("unknown error"+type)

  }
}

//parent component
function App() {
  //lifting state up
  //const [notes, setnotes] = useState([]);
   const [notes,dispatch]=useReducer(notesreducer,[])
  const handleaddnotes = (newobject) => {
    //setnotes((prevnotes) => [...prevnotes, newobject]);

    dispatch({type:"addnewnote",payload:newobject})
  };

  //dellet event notelist:
  const handleondelet = (id) => {
   // setnotes((filternotes) => filternotes.filter((note) => note.id !== id));
   dispatch({type:"deletenote",payload:id})
  };

  //completed note:
  const handlecompletenote = (event) => {
    const noteId = Number(event.target.value);
   /* setnotes((completed) =>
      completed.map((note) =>
        note.id === noteId ? { ...note, completed: !note.completed } : note,
      ),
    );*/

    dispatch({type:"complete",payload:noteId})
  };
  //sort
  const [sortBy, setsortBy] = useState("latest");
  let sortedNotes = notes;
  if (sortBy === "latest")
    sortedNotes = [...notes].sort(
      (a, b) => new Date(b.createsAt) - new Date(a.createsAt),
    );

  if (sortBy === "earliest")
    sortedNotes = [...notes].sort(
      (a, b) => new Date(a.createsAt) - new Date(b.createsAt),
    );

  if (sortBy === "completed")
    sortedNotes = [...notes].sort(
      (a, b) => Number(a.completed) - Number(b.completed),
    );
  return (
    <section className="bg-gray-50  font-extralight max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 my-5">
      {/**noteheader */}
      <Noteheader
        notes={notes}
        sortBy={sortBy}
        onsort={(e) => setsortBy(e.target.value)}
      />
      <div className="flex flex-col sm:flex-row  my-5">
        {/**props: */}
        <Addnewnote onaddnotes={handleaddnotes} />
        <div className="my-3 mx-3 flex flex-col sm:w-lg sm:mx-auto">
          <Notelist
            notes={sortedNotes}
            ondelete={handleondelet}
            oncomplete={handlecompletenote}
          />
        </div>
      </div>
    </section>
  );
}

export default App;
