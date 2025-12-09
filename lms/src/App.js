
/*import React, { useState } from "react";

function App() {
  const [num, setNum] = useState(12);  
  const [light, setLight] = useState(false);

  const increase = () => setNum(num + 1);  
  const decrease = () => setNum(num - 1);   

  return (
    <div>
      {num}
      <br /><br />
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
    </div>
  );
}

export default App;

*/



/*
import React, { useState } from "react";

function App() {
  const [num, setNum] = useState(["value1", "value2","value3"]);
  return (
    <div>
      <ul>
        {num.map((e,i)=>{

        return (
          <li key={i}>{e}</li>
        )
        })}
      </ul>
    </div>
  );
}

export default App;

*/

import React, { useState } from "react";

function App() {
  const [num, setNum] = useState([
    { name: "Roshan", num: 18 },
    { name: "Ram", num: 19 },
    { name: "Rani", num: 10 }
  ]);

  return (
    <div>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>RollNo</th>
          </tr>
        </thead>

        <tbody>
          {num.map((e) => (
            <tr key={e.num}>
              <td>{e.name}</td>
              <td>{e.num}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
