import React from "react";

const Card = (props) => {
  console.log(props);
  return (
    <div className="card">
      <img src={props.img} alt="" />
      <h1>
        {props.user}, {props.age}
      </h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      <button>View Profile</button>
    </div>
  );
};

export default Card;

//  <img
//         src="https://plus.unsplash.com/premium_photo-1691858887807-6d4f32171b2d?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
//         alt=""
//       />
