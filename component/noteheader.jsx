/** @format */

import { useState } from "react";

export default Noteheader;

function Noteheader({ notes, sortBy, onsort }) {
  return (
    <div className="flex items-center justify-between border-b-2 border-gray-300 py-5">
      <div>
        <h2 className="font-bold text-lg">My Notes ({notes.length})</h2>
      </div>
      <div>
        <select
          value={sortBy}
          onChange={onsort}
          class="text-sm text-gray-600 font-bold w-fit border border-gray-300 rounded-lg shadow-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all duration-300 ease-in-out"
        >
          <option value="latest" className="" selected>
            sort besed on latest notes
          </option>
          <option value="earliest" className="">
            sort besed on earliest notes
          </option>
          <option value="completed" className="">
            sort besed on completed notes
          </option>
        </select>
      </div>
    </div>
  );
}
