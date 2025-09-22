const Footer = () => {
    return (
        <div className="flex justify-between items-center bg-blue-200 py-3 px-2 text-md text-blue-600 font-medium">
            <div>Made with ❤️</div>
            <div>© {new Date().getFullYear()}</div>
            <div>by TechieMike</div>
        </div>
    );
};

export default Footer;
