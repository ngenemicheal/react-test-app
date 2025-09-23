import { useState } from "react";
import "./App.css";

const Button = ({ label, bgColor, borderColor, onClick }) => {
    return (
        <button
            className={`py-1 px-4 ${bgColor} ${borderColor} border rounded-md transition-colors duration-200 ease-in-out hover:opacity-80`}
            onClick={onClick}
        >
            {label}
        </button>
    );
};

const App3 = () => {
    const [message, setMessage] = useState("press a button!");
    const [toggled, setToggled] = useState(false);
    const [iconToggled, setIconToggled] = useState(false);
    const [count, setCount] = useState(0);

    const buttons = [
        {
            label: "Button 1",
            bg: "bg-cyan-200",
            border: "border-cyan-300",
            message: "yayyyyy!",
        },
        {
            label: "Button 2",
            bg: "bg-purple-200",
            border: "border-purple-300",
            message: "woooo!",
        },
        {
            label: "Button 3",
            bg: "bg-amber-200",
            border: "border-amber-300",
            message: "byeeeee!",
        },
        {
            label: "Button 4",
            bg: "bg-rose-200",
            border: "border-rose-300",
            message: "whatttt?",
        },
    ];

    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <div className="mb-5 text-2xl font-medium text-stone-700">
                {message}
            </div>

            <div className="flex justify-start gap-5 text-stone-800">
                {buttons.map((btn, idx) => (
                    <Button
                        key={idx}
                        label={btn.label}
                        bgColor={btn.bg}
                        borderColor={btn.border}
                        onClick={() => setMessage(btn.message)}
                    />
                ))}
            </div>

            <div className="mt-5">
                <Button
                    label="Reset"
                    bgColor="bg-white"
                    borderColor="border-black"
                    // not ideal but it goes
                    onClick={() => location.reload()}
                />
            </div>

            <div className="mt-5">
                <div className="bg-green-100 border-1 border-green-300 p-5 rounded-md flex flex-col justify-center items-center gap-3 mb-5">
                    <span className="hidden" id="faceIcon">
                        <i
                            class="fa-solid fa-face-smile text-xl text-green-500"
                            id="faceIcon"
                        ></i>
                    </span>
                    <button
                        className="px-3 py-1 bg-green-700 rounded-full text-green-100"
                        onClick={() => {
                            const face_icon = document.getElementById("faceIcon");
                            face_icon.classList.toggle("hidden");
                        }}
                    >
                        click me
                    </button>
                </div>
                <div
                    className={`border-1 ${
                        toggled
                            ? "bg-red-100 border-red-300"
                            : "bg-blue-100  border-blue-300"
                    } p-5 rounded-md flex flex-col justify-center items-center gap-3 mb-5 transition-colors duration-300`}
                >
                    <span className="hidden" id="faceIcon">
                        <i
                            class="fa-solid fa-face-smile text-xl text-blue-500"
                            id="faceIcon"
                        ></i>
                    </span>
                    <button
                        className={`px-3 py-1 rounded-full transition-colors duration-300 
                ${
                    toggled
                        ? "bg-red-600 text-red-100"
                        : "bg-blue-700 text-blue-100"
                }`}
                        onClick={() => setToggled(!toggled)}
                    >
                        click me
                    </button>
                </div>
                <div className="bg-purple-100 border-1 border-purple-300 p-5 rounded-md flex flex-col justify-center items-center gap-3">
                    <span
                        className={`${iconToggled ? "" : "hidden"}`}
                        id="faceIcon"
                    >
                        <i
                            class="fa-solid fa-face-smile text-xl text-purple-500"
                            id="faceIcon"
                        ></i>
                    </span>
                    <button
                        className={`px-3 py-1 rounded-full transition-colors duration-300 bg-purple-700 text-purple-100`}
                        onClick={() => setIconToggled(!iconToggled)}
                    >
                        click me
                    </button>
                </div>
            </div>

            <div className="mt-5 flex justify-center items-center gap-5">
                <button className="px-3 py-1 bg-red-500 rounded-lg flex justify-center items-center font-bold text-xl cursor-pointer" onClick={() => setCount(count - 1)}>-</button>
                <div className="text-lg font-semibold">{count}</div>
                <button className="px-3 py-1 bg-green-500 rounded-lg flex justify-center items-center font-bold text-xl cursor-pointer" onClick={() => setCount(count + 1)}>+</button>
            </div>
        </div>
    );
};

export default App3;
