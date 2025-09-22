const searchInput = document.getElementById("search_input");
const xMarkIcon = document.getElementById("x_mark_icon");

searchInput.addEventListener("input", (e) => {
    const xMark = document.getElementById("x_mark");
    if (e.target.value.length > 0) {
        xMark.classList.remove("hidden");
    } else {
        xMark.classList.add("hidden");
    }
});

xMarkIcon.addEventListener("click", () => {
    searchInput.value = "";
    document.getElementById("x_mark").classList.add("hidden");
    searchInput.focus();
});

const Main = () => {
    return (
        <div className="flex flex-col justify-center items-center h-[800px] bg-amber-100">
            <div className="text-7xl font-medium text-amber-500">Foogle</div>
            <div className="bg-amber-200 flex justify-start items-center h-[60px] my-7 rounded-full w-2/4 px-5">
                <i className="fa-solid fa-magnifying-glass text-amber-500 text-2xl"></i>
                <input
                    type="text"
                    id="search_input"
                    className="p-2  w-full m-5 text-start outline-0 text-amber-700 font-medium text-lg"
                    placeholder="Search Foogle or type a URL"
                />
                <div className="flex justify-center items-center gap-7">
                    <span id="x_mark" className="cursor-pointer hidden">
                        <i
                            className="fa-solid fa-xmark text-amber-500 text-lg"
                            id="x_mark_icon"
                        ></i>
                    </span>
                    <i className="fa-solid fa-microphone text-amber-500 text-lg cursor-pointer"></i>
                    <i className="fa-solid fa-camera text-amber-500 text-lg cursor-pointer"></i>
                </div>
            </div>

            <div className="flex justify-center items-center gap-3 text-blue-800 font-medium">
                <button className="bg-blue-400 px-3 py-2 rounded-lg">
                    Foogle Search
                </button>
                <button className="bg-blue-400 px-3 py-2 rounded-lg">
                    Image Search
                </button>
            </div>
        </div>
    );
};

export default Main;
