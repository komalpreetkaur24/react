import React from "react";
import Card from "./components/Card";

//props
// number ko hum {} ke andr likh dete hai number, array or variable
// value="properties"  props mtlb properties hota hai toh usko hum ="" mei hee likhte hai naki :
// Card component dekha jaye toh ek function hee hai and function ko hum call krte hai and call mei hum value paas krdete hai

const App = () => {
  return (
    <div className="parent">
      <Card
        user="Preet"
        age={24}
        img="https://plus.unsplash.com/premium_photo-1731404830883-67fffdba8339?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
      />
      <Card
        user="Gurleen"
        age={6}
        img="https://images.unsplash.com/photo-1795246369117-b002bece0bcb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
      />
    </div>
  );
};

export default App;
