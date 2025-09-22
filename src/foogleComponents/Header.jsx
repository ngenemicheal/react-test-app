const Header = () => {
    return (
        <div className="bg-red-200 flex justify-between px-4 py-2 text-red-600">
            <div className="flex items-center gap-4">
                <div>About</div>
                <div>Store</div>
            </div>
            <div className="flex items-center gap-4">
                <div>Settings</div>
                <div>
                    <i className="fa-regular fa-user text-md text-rose-400 hover:text-rose-900 hover:scale-120 transition-all duration-300 ease-in-out"></i>
                </div>
            </div>
        </div>
    );
};

export default Header;
