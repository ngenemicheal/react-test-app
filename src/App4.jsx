import { useState } from "react";

const App4 = () => {

    const [message, setMessage] = useState('Hello!!!');

    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <div className="mb-5 text-2xl font-medium text-stone-700">
                {message}
            </div>

            <div className="mt-5 flex justify-start gap-5">
                <button className="p-2 bg-amber-200 font-semibold rounded-lg" onClick={() => setMessage('Goodbye')}>Press Me</button>
                <button className="p-2 bg-amber-200 font-semibold rounded-lg" onClick={() => setMessage('Yeakkkk')}>Press Me2</button>
                <button className="p-2 bg-amber-200 font-semibold rounded-lg" onClick={() => setMessage('uck')}>Press Me3</button>
            </div>
        </div>
    );
};

export default App4;
