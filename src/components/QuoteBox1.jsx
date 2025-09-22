const QuoteBox1 = (props) => {
    const { text, author, bio } = props.quote;
    return (
        <div className="flex flex-col m-4">
            <div className="bg-cyan-600 p-4 w-[350px] text-cyan-100 rounded-t-lg">
                {text}
            </div>
            <div className="bg-stone-200 p-4 flex flex-col items-center border-1 border-stone-300 rounded-b-lg border-t-0">
                <div className="text-cyan-900 text-lg font-medium">
                    {author}
                </div>
                <div className="text-stone-800">{bio}</div>
            </div>
        </div>
    );
};

export default QuoteBox1;
