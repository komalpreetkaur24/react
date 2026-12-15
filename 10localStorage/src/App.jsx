// local Storage
// browser ki memory
// wesbite pe thodi c infomation agr hum store krwana chahte hai toh we can store it with the help of local storage

// session storage

// 

import React from 'react'

const App = () => {

  localStorage.clear()

  localStorage.setItem("user", "Preet")

  let user = localStorage.getItem("user")

  console.log(user)

  localStorage.removeItem("user");
  return (
    <div>App</div>
  )
}

export default App

