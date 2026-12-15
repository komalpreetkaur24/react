// // fetch method

// import React from 'react'

// const App = () => {

//   // async se yeh function ko async bana dia 
//   // await mtlb jat tak response nhi aata tab tak aap kro wait
//   async function getData() {
//     const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')

//     console.log(response);

//   }
//   return (
//     <div>
//       <button onClick={getData}>Get Data</button>
//     </div>
//   )
// }

// export default App


//fetch method using arror function
// import React from 'react'

// const App = () => {

//   const getData = async () => {
//     const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')


//     const data = await response.json();
//     console.log(data);

//   }
//   return (
//     <div>
//       <button onClick={getData}>Click</button>
//     </div>
//   )
// }

// export default App

// fetch aur axios dono api call krne ka kaam kr re hai axios error ko thoda zada ache se manage krta hai

// axios
import React, { useState } from 'react'
import axios from 'axios'

const App = () => {

  const [data, setData] = useState([])

  const getData = async () => {
    const response = await axios.get("https://picsum.photos/v2/list")

    // console.log(response.data);
    setData(response.data)

    // or we can directly do destructing
    // const { data } = await axios.get("https://jsonplaceholder.typicode.com/posts/1")

    // console.log(data);

  }

  return (
    <div>
      <button onClick={getData}>Click</button>
      <div>
        {data.map(function (elem, idx) {
          return <h3>Hello, {elem.author} {idx}</h3>
        })}
      </div>
    </div>
  )
}

export default App
