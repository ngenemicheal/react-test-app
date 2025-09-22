const QuoteBox3 = (props) => {
    const { text, author, bio } = props.quote;
    return (
        <div className="flex flex-col items-start">
            <div className="bg-rose-400 text-white p-6 text-lg rounded-lg rounded-bl-none">
                {text}
            </div>
            <div className="border-2 border-rose-400 p-4 bg-rose-100 rounded-b-lg border-t-0 ">
                <div className="text-rose-700 text-lg">{author}</div>
                <div className="text-rose-500">{bio}</div>
            </div>
        </div>
    );
};

export default QuoteBox3;
