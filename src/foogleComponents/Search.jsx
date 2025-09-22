import React from "react";

const Search = () => {
    return (
        <div className="flex-1 flex flex-col justify-center items-center bg-red-100">
            <div className="text-7xl text-red-500 mb-5">Foogle</div>
            <div className="flex justify-start items-center bg-red-200 border border-red-300 px-5 py-2 rounded-full w-80">
                <i className="fa-solid fa-magnifying-glass text-red-400 text-xl ml-1"></i>
                <input
                    type="text"
                    name="search_input"
                    id="search_input"
                    className="flex-1 bg-red-200 mx-2 outline-0 text-red-500 font-medium"
                />
            </div>
            <div className="flex items-center gap-3 mt-4 text-violet-500 font-medium">
                <button className="bg-violet-200 px-4 py-2 rounded-md">
                    Foogle Search
                </button>
                <button className="bg-violet-200 px-4 py-2 rounded-md">
                    Image Search
                </button>
            </div>
        </div>
    );
};

export default Search;
