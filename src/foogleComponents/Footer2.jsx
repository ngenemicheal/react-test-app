const HeartBreakIcon = () => {
    return (
        <>
            {" "}
            <i class="fa-solid fa-heart-pulse fa-beat-fade text-red-500"></i>
        </>
    );
};

const Footer2 = () => {
    return (
        <div className="flex justify-between bg-violet-200 text-violet-500 p-2">
            <div>This site aint real</div>
            <div>
                made with sweat and{" "}
                <a
                    href="https://tailwindcss.com"
                    target="_blank"
                    className="font-medium text-violet-600 underline"
                >
                    TailwindCSS
                </a>
            </div>
            <div className="font-medium">
                By Techie Mike
                <HeartBreakIcon />
            </div>
        </div>
    );
};

export default Footer2;
