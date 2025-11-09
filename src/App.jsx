

// import { useState } from 'react'

// function App() {
//   const [color,setColor] = useState("olive")

//   return (
//     <div className="w-screen h-screen flex items-end justify-center items-end rounded-3xl "
//      style={{ backgroundColor: "color" }}>
 

// <div classname= "outline-none px-8 py-4 rounded-full shadow-lg" 
// style={{backgroundColor: "white"}}> 
// onClick={() => setColor("red")}

// <button 
// className="outline-none rounded-full bg-white  shadow-lg gap-6 bottom-30"
// style={{backgroundColor: "red"}}>Red</button>


// <button 
// className="outline-none rounded-full bg-white shadow-lg gap-6 bottom-30"
// style={{backgroundColor: "pink"}}>pink</button>


// <button 
// className="outline-none rounded-full bg-white shadow-lg gap-6 bottom-30"
// style={{backgroundColor: "green"}}>green</button>


// <button 
// className="outline-none rounded-full bg-white shadow-lg gap-6 bottom-30"
// style={{backgroundColor: "blue"}}>blue</button>

// <button 
// className="outline-none rounded-full bg-white shadow-lg gap-6 bottom-30"
// style={{backgroundColor: "orange"}}>orange</button>
//  </div>
//  </div>

//   );
// }

// export default App;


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
