/** @format */

import { useState } from "react";

export default Addnewnote;

function Addnewnote({ onaddnotes }) {
  //state for input title value
  const [title, setTitle] = useState("");
  //for descripsion input
  const [descripsion, setDiscription] = useState("");

  const handlesubmit = (e) => {
    e.preventDefault();

    if (!title || !descripsion) return null;
    const newobject = {
      title,
      descripsion,
      id: Date.now(),
      completed: false,
      createsAt: new Date().toISOString(),
    };
    console.log(newobject);
    //empety input after inter:
    setTitle("");
    setDiscription("");

    onaddnotes(newobject);
  };

  return (
    <div className="py-2 flex sm:w-md flex-col">
      <h3 className="pl-5 pb-3 font-bold  ">Add New Note</h3>
      <form onSubmit={handlesubmit} className="flex flex-col">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          className="text-sm font-medium my-3 bg-white p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 transition-all duration-300 ease-in-out"
          placeholder="note title..."
        />
        <input
          value={descripsion}
          onChange={(e) => setDiscription(e.target.value)}
          type="text"
          className="text-sm font-medium my-3 bg-white p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 transition-all duration-300 ease-in-out"
          placeholder="note descripsion..."
        />
        <button
          type="submit"
          className="cursor-pointer my-5 py-2 rounded-2xl  text-white bg-blue-500 hover:bg-blue-700"
        >
          Add New Note
        </button>
      </form>
    </div>
  );
}
