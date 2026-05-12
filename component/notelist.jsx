/** @format */
import Message from "./message";
export default Notelist;

function Notelist({ notes, ondelete, oncomplete }) {
  return (
    <div className="">
      {/**note status */}
      <Notestatus note={notes} />
      {notes.map((note) => (
        <Noteitem
          key={note.id}
          note={note}
          ondelete={ondelete}
          oncomplete={oncomplete}
        />
      ))}
    </div>
  );
}

function Noteitem({ note, ondelete, oncomplete }) {
  const Option = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return (
    <div className="text-sm  h-fit font-medium my-6 bg-white p-3 rounded-lg shadow-sm sm:mx-5 ">
      <div className="flex items-center justify-between w-full pb-2 border-b-2 border-gray-200">
        <div className="flex-1 ">
          <p
            className={`font-semibold text-gray-800 break-word
                   ${note.completed ? "line-through opacity-60" : ""}`}
          >
            {note.title}
          </p>
          <textarea
            className="text-gray-500 w-full p-2  appearance-none
                   bg-transparent border-none outline-none resize-none
                   focus:ring-0 focus:outline-none text-sm break-word overflow-auto"
          >
            {note.descripsion}
          </textarea>
        </div>
        <div className="flex items-center">
          <button onClick={() => ondelete(note.id)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-5 text-red-400"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
              />
            </svg>
          </button>
          <input
            type="checkbox"
            className="ml-3 w-4 h-4 "
            name={note.id}
            id={note.id}
            value={note.id}
            onChange={oncomplete}
          />
        </div>
      </div>
      <div className="py-3 text-gray-400 ">
        {new Date(note.createsAt).toLocaleDateString("en-US", Option)}
      </div>
    </div>
  );
}

function Notestatus({ note }) {
  const Allnotes = note.length;
  const completedNotes = note.filter((n) => n.completed).length;
  const UncompletesNote = Allnotes - completedNotes;
  if (!Allnotes)
    return (
    <Message icon="☘️" text=" No notes have been added.">
      {/**children props */}
      <p>add somthing🍭</p>
    </Message>
    );
  return (
    <div className="flex  items-center justify-center text-md ">
      <div className="flex mr-5 items-center">
        <p className="font-medium text-gray-600">all</p>
        <span className="ml-2 p-1 badge">{Allnotes}</span>
      </div>
      <div className="flex mr-5 items-center">
        <p className="font-medium text-gray-600">completed</p>
        <span className="ml-2 p-1 badge">{completedNotes}</span>
      </div>
      <div className="flex items-center">
        <p className="font-medium text-gray-600">open</p>
        <span className="ml-2 p-1  badge">{UncompletesNote}</span>
      </div>
    </div>
  );
}
