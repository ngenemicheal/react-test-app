import "./App.css";
import Button from "./components/Button";
import Cat from "./components/Cat";
import Dog from "./components/Dog";
import Message from "./components/Message";
import QuoteBox1 from "./components/QuoteBox1";
import QuoteBox2 from "./components/QuoteBox2";
import QuoteBox3 from "./components/QuoteBox3";

const Title = () => {
  return (
    <h1 className="text-5xl text-green-500 mb-5 p-5 border-1 border-cyan-500">
      Welcome to React App
    </h1>
  );
};

const Description = () => {
  return <p>This is a simple React application from Internal Components.</p>;
};

const quote1 = {
  text: "One of the most productive days was throwing away 1000 lines of code.",
  author: "Ken Thompson",
  bio: "Designer of Linux Operating System",
};

const quote2 = {
  text: "A ship in port is safe, but that's not what ships are built for.",
  author: "Admiral Grace Hopper",
  bio: "Inventor of Programming Compilers",
};

const quote3 = {
  text: "If you optimize everything, you will always be unhappy.",
  author: "Donald Knuth",
  bio: "Pioneer of Algorithm Analysis",
};

function App() {
  return (
    <>
      <div className="flex flex-col items-center">
        <Title />
        <Description />
        <Message text="This is from props v1" large={true} dark={true} />
        <Message text="This is from props v2" large={false} dark={false} />
        <p
          className="mt-5 bg-red-800 text-rose-200 p-3 rounded-3xl hover:bg-rose-200 hover:text-red-800 shadow-xl shadow-blue-200 hover:shadow-2xl hover:shadow-orange-900 w-3/4 text-center"
          style={{ cursor: "pointer" }}
        >
          Enjoy building your components!
        </p>

        <div className="mt-5 flex items-center justify-center gap-7">
          <button
            className="border-1 border-lime-800 py-1 px-5 rounded-lg text-lime-900"
            onClick={() => alert("Button 1 clicked!")}
          >
            first
          </button>

          <button
            className="px-10 py-2 bg-sky-500 text-white rounded-md"
            onClick={() => alert("Button 2 clicked!")}
          >
            second
          </button>

          <button
            className="bg-purple-300 text-purple-800 py-1 px-5 rounded-2xl hover:bg-purple-800 hover:text-purple-300  transition duration-300 ease-in-out"
            onClick={() => alert("Button 3 clicked!")}
          >
            third
          </button>

          <button
            className="bg-cyan-900 text-white p-7 rounded-lg hover:bg-sky-300 hover:text-cyan-900 transition duration-300 ease-in-out"
            onClick={() => alert("Button 4 clicked!")}
          >
            fourth
          </button>
        </div>

        <div className="my-5 flex items-center justify-center gap-7">
          <Button label="Submit" style="submit" />
          <Button label="Click Me" />
        </div>
      </div>

      <div className="mt-5">
        <div className="h-64 p-4 m-4 border-1 border-blue-500 flex justify-center">
          <Cat />
          <Cat />
          <Cat />
        </div>
        <div className="h-64 p-4 m-4 border-1 border-red-500 flex justify-between">
          <Cat />
          <Cat />
          <Cat />
        </div>
        <div className="h-64 p-4 m-4 border-1 border-green-500 flex justify-center items-center">
          <Cat />
          <Cat />
          <Cat />
        </div>
        <div className="h-64 p-4 m-4 border-1 border-purple-500 flex justify-around items-end">
          <Cat />
          <Cat />
          <Cat />
        </div>
        <div className="h-64 p-4 m-4 border-1 border-orange-500 flex justify-between items-center">
          <Cat />
          <Cat />
          <Cat />
        </div>
      </div>

      <div className="mt-5">
        <div className="h-72 p-4 m-4 border-1 border-blue-500 flex justify-center items-center">
          <Dog />
          <Dog />
          <Dog />
        </div>

        <div className="h-72 p-4 m-4 border-1 border-red-500 flex flex-col items-center justify-between">
          <Dog />
          <Dog />
          <Dog />
        </div>

        <div className="h-72 p-4 m-4 border-1 border-orange-500 flex flex-col justify-end">
          <Dog />
          <Dog />
          <Dog />
        </div>
        <div className="h-72 p-4 m-4 border-1 border-pink-500 flex flex-col justify-around items-end">
          <Dog />
          <Dog />
          <Dog />
        </div>
      </div>

      <div className="mt-7 flex flex-col  items-center">
        <div className=" border-1 border-gray-500 w-124 flex flex-col items-center">
          <h1 className="text-5xl my-7">Instagram</h1>
          <input
            type="text"
            name=""
            id=""
            placeholder="Phone number, username or email"
            className="border-1 border-gray-500 rounded p-2 mb-3 w-3/4"
          />
          <input
            type="text"
            name=""
            id=""
            placeholder="Password"
            className="border-1 border-gray-500 rounded p-2 mb-3 w-3/4"
          />

          <button className="mt-3 bg-blue-600 py-2 w-3/4 rounded-lg text-lg text-white">
            Log In
          </button>

          <h3 className="mt-5 text-2xl">OR</h3>

          <div className="mt-5 flex gap-3">
            <i className="fa-brands fa-square-facebook text-3xl text-blue-700"></i>
            <p>Log in with Facebook</p>
          </div>

          <p className="my-5">Forgot password?</p>
        </div>

        <div className=" border-1 border-gray-500 w-124 flex flex-col items-center mt-3 p-5">
          <p className="text-lg">Don't have an account? Sign up?</p>
        </div>

        <p className="m-5">Get the app.</p>

        <div className="flex gap-3">
          <div className="px-[64px] py-5 bg-black rounded-xl"></div>
          <div className="px-[64px] py-5 bg-black rounded-xl"></div>
        </div>

        <div className="mt-7 flex gap-3">
          <p>English</p>
          <p>Spanish</p>
          <p>French</p>
          <p>German</p>
          <p>Italian</p>
          <p>Portuguese</p>
          <p>Japanese</p>
          <p>Chinese</p>
          <p>Russian</p>
          <p>Arabic</p>
          <p>Hindi</p>
        </div>

        <div className="mt-2 flex gap-3">
          <p>English</p>
          <p>@ 2023 Instagram from Meta</p>
        </div>
      </div>

      {/* My solution */}
      <div className="mt-7 flex flex-col items-center">
        <div className="mt-7 flex flex-col gap-0">
          <div className="text-lg text-white bg-cyan-700 p-7 w-md rounded-t-lg">
            <div>{quote1.text}</div>
          </div>
          <div className="text-gray-700 bg-gray-300 p-5 w-md flex flex-col items-center rounded-b-lg">
            <p className="text-base text-cyan-700">{quote1.author}</p>
            <p className="text-sm">{quote1.bio}</p>
          </div>
        </div>

        <div className="mt-7 flex justify-center w-full">
          <div className="flex flex-col items-start justify-center bg-blue-800 text-white p-3 rounded-l-lg gap-3 w-64">
            <div className="text-3xl">{quote2.author}</div>
            <div className="text-md">{quote2.bio}</div>
          </div>
          <div className="p-5 border-1 border-gray-400 rounded-r-full flex items-center justify-center w-2/5">
            <p>{quote2.text}</p>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-start">
          <div className="text-md text-pink-100 font-medium bg-rose-500 p-7 rounded-lg rounded-bl-none">
            <p>{quote3.text}</p>
          </div>
          <div className="text-md bg-pink-100 font-medium text-rose-500 p-3 border-1 border-rose-500 rounded-b-lg border-t-0  rounded-t-none flex flex-col items-start">
            <h3>{quote3.author}</h3>
            <p className="text-base font-light">{quote3.bio}</p>
          </div>
        </div>
      </div>

      {/* Tutorial Solution */}

      <div className="mt-7 flex flex-col items-center gap-5">
        <QuoteBox1 quote={quote1} />
        <QuoteBox2 quote={quote2} />
        <QuoteBox3 quote={quote3} />
      </div>
    </>
  );
}

export default App;
