import React from "react";

const Button = (props) => {
    const { label, style } = props;
    return (
        <button
            className={`${
                style === "submit"
                    ? "text-xl rounded-full"
                    : "text-base rounded"
            } bg-blue-300 text-blue-800 border-1 border-blue-900 py-1 px-3`}
        >
            {label}
        </button>
    );
};

export default Button;
