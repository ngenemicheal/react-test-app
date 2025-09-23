import { useState } from "react";
import clsx from "clsx";
import "./index.css";

const App5 = () => {

    const [toggled, setToggled] = useState(false);

    function switchToggle() {
        setToggled(!toggled);
    }

    return (
        <div className={clsx("flex flex-col items-center justify-center h-screen", toggled ? "bg-amber-100" : "bg-green-100")}>
            <div className={clsx("px-3 py-5", toggled ? "bg-stone-400" : "bg-stone-200")} onClick={() => switchToggle()}></div>
            <div className={clsx("px-3 py-5", toggled ? "bg-stone-200" : "bg-stone-400")} onClick={() => switchToggle()}></div>
        </div>
    );
};

export default App5;
