const QuoteBox2 = (props) => {
    const { text, author, bio } = props.quote;
    return (
        <div className="flex">
            <div className="bg-blue-500 w-64 p-4 rounded-l-lg">
                <div className="text-3xl text-white mb-2">{author}</div>
                <div className="text-blue-300">{bio}</div>
            </div>
            <div className="w-[300px] border-1 border-stone-400 p-8 text-stone-700 rounded-r-full flex items-center justify-center">
                {text}
            </div>
        </div>
    );
};

export default QuoteBox2;
