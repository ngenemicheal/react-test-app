// ///////////////////////////////////////////////////////////////////////////////////////////////////
// My Solution
// import Footer from "./myFoogleComponents/Footer";
// import Main from "./myFoogleComponents/Main";
// import Nav from "./myFoogleComponents/Nav";

import Footer2 from "./foogleComponents/Footer2";
import Header from "./foogleComponents/Header";
import Search from "./foogleComponents/Search";

// function App2() {
//     return (
//         <>
//             <Nav />
//             <Main />
//             <Footer />
//         </>
//     );
// }

// ///////////////////////////////////////////////////////////////////////////////////////////////////

function App2() {
    return (
        <div className="h-screen flex flex-col">
            <Header />
            <Search />
            <Footer2 />
        </div>
    );
}

export default App2;
