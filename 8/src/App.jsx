// hooks
// useState

// variable
// import React, { useState } from "react";

// const App = () => {
//   const [num, setNum] = useState(2);

//   function clickf() {
//     setNum(4);
//   }
//   return (
//     <div>
//       <h1>the value of num is {num}</h1>
//       <button onClick={clickf}>click me</button>
//     </div>
//   );
// };

// export default App;

// string
// import React, { useState } from "react";

// const App = () => {
//   const [name, setName] = useState("Preet");

//   function changeName() {
//     setName("Komalpreet Kaur");
//   }

//   return (
//     <div>
//       <h1>the name of the user is {name}</h1>
//       <button onClick={changeName}>click me</button>
//     </div>
//   );
// };

// export default App;

// counter

// import React, { useState } from "react";

// const App = () => {
//   const [num, setInc] = useState(0);

//   function incVal() {
//     setInc(num + 1);
//   }

//   function decVal() {
//     setInc(num - 1);
//   }
//   return (
//     <div>
//       <h1>{num}</h1>
//       <button onClick={incVal}>increase</button>
//       <button onClick={decVal}>decrease</button>
//     </div>
//   );
// };

// export default App;

// import React, { useState } from "react";

// const App = () => {
//   const [num, setNum] = useState({ user: "Preet", age: 23 });

//   const btnClicked = () => {
//     const newNum = { ...num }; // dereferncing purane ki values new mei copy krna
//     newNum.user = "Komal";
//     newNum.age = 24;

//     setNum(newNum);
//   };
//   return (
//     <div>
//       <h1>
//         {num.user}, {num.age}
//       </h1>
//       <button onClick={btnClicked}>click</button>
//     </div>
//   );
// };

// export default App;

// import React, { useState } from "react";

// const App = () => {
//   const [num, setNum] = useState([10, 20, 30]);

//   const btnClicked = () => {
//     const newNum = [...num]; // derefrencing
//     newNum.push(90);

//     setNum(newNum);
//   };

//   return (
//     <div>
//       <h1>{num}</h1>
//       <button onClick={btnClicked}>Click</button>
//     </div>
//   );
// };

// export default App;

// we can update things in this way as well
// setNum(prev=>({...prev, age:50}))

// batch update
// setNum(prev=>(prev+1))
