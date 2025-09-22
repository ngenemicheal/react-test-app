const Message = (props) => {
    const { text, large, dark } = props;
    return (
        <div
            style={{
                fontSize: large ? "36px" : "24px",
            }}
            className={`${
                dark
                    ? "bg-orange-900 text-amber-500 hover:bg-orange-400"
                    : "bg-amber-500 text-orange-900 hover:bg-orange-600"
            } shadow-lg shadow-blue-500/50 rounded-3xl mt-5 hover:shadow-3xl w-3/4 text-center`}
        >
            {text}
        </div>
    );
};

export default Message;
