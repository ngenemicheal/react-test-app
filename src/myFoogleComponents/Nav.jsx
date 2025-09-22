const Nav = () => {
    return (
        <nav className="flex justify-between items-center bg-amber-200 px-7 py-4 w-full text-amber-700 font-medium">
            <div className="flex items-center gap-7">
                <div>About</div>
                <div>Store</div>
            </div>
            <div className="flex items-center gap-7">
                <div>Preference</div>
                <div>
                    <i className="fa-solid fa-user"></i>
                </div>
            </div>
        </nav>
    );
};

export default Nav;
