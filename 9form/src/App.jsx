// form handling
// form ka ek default behavior hai ki jb bhi form submit hota hai toh page reload hojata hai
// and we want to prevent this default behaviour
// e.preventDefault() se form ke default behaviour ko prevent kr lete hai

// import React from "react";

// const App = () => {
//   const submitHandler = (e) => {
//     e.preventDefault();
//     console.log("Form SUbmitted");
//   };

//   return (
//     <div>
//       <form
//         onSubmit={(e) => {
//           submitHandler(e);
//         }}
//       >
//         <input type="text" placeholder="enter your name" />
//         <button>Submit</button>
//       </form>
//     </div>
//   );
// };

// export default App;

// two way binding --> inputs ko manage krne ke leye
// if you want to do any changes in the input, form ko submit krna, form ke data ko use krna toh we use two way binding

import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Form Submitted By", title);

    setTitle("");
  };

  return (
    <div>
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
      >
        <input
          type="text"
          placeholder="enter your name"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default App;
