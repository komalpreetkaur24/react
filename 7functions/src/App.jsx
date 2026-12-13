// import React from "react";

// const App = () => {
//   function btncliclked() {
//     console.log("button is clicked");
//   }

//   return (
//     <div>
//       <button onClick={btncliclked}> click here</button>
//     </div>
//   );
// };

// export default App;

import React from "react";

const App = () => {
  function inputChanging() {
    console.log("user is typing");
  }

  return (
    <div>
      <input
        onChange={function () {
          inputChanging();
        }}
        type="text"
        placeholder="Enter Name"
      />
    </div>
  );
};

export default App;
