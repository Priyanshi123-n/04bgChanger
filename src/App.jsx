
<<<<<<< HEAD



=======
>>>>>>> 8f9e68cbbd0d299de423d956079f144b52e6f613
import { useState } from "react";

function App() {
  const [color, setColor] = useState("black");

  return (
    <div
      className="w-screen h-screen duration-200"
      style={{ backgroundColor: color }}
    >
      <div className="fixed bottom-12 inset-x-0 bg-white flex justify-center gap-6 p-4 rounded-xl shadow-lg">
        <div classname= "outline-none px-8 py-4 rounded-full shadow-lg" 
        style={{backgroundColor: "white"}}> 
        <button
          onClick={() => setColor("red")}
          className="px-4 py-2 rounded-lg text-white"
          style={{ backgroundColor: "red" }}
        >
          Red
        </button>

        <button
          onClick={() => setColor("blue")}
          className="px-4 py-2 rounded-lg text-white"
          style={{ backgroundColor: "blue" }}
        >
          Blue
        </button>

        <button
          onClick={() => setColor("green")}
          className="px-4 py-2 rounded-lg text-white"
          style={{ backgroundColor: "green" }}
        >
          Green
        </button>

        <button
          onClick={() => setColor("yellow")}
          className="px-4 py-2 rounded-lg text-white"
          style={{ backgroundColor: "yellow" }}
        >
          yellow
        </button>

        <button
          onClick={() => setColor("pink")}
          className="px-4 py-2 rounded-lg text-white"
          style={{ backgroundColor: "pink" }}
        >
          pink
        </button>

         <button
          onClick={() => setColor("black")}
          className="px-4 py-2 rounded-lg text-white"
          style={{ backgroundColor: "black" }}
        >
          black
        </button>

        <button
          onClick={() => setColor("purple")}
          className="px-4 py-2 rounded-lg text-white"
          style={{ backgroundColor: "purple" }}
        >
          purple
        </button>


      </div>
    </div>
    </div>
  );
}

export default App;
