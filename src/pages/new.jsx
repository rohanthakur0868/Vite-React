import React, { useEffect, useState } from 'react';

const Myapi = () => {
  const [myapi, setmyapi] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/comments')
  
      .then(req => req.json())
      .then(data => setmyapi(data));
  }, []);

  
  const handleClick = (name) => {
    alert(`You clicked on ${name}`);
  }

  return (
    <div>
      {/* <h1>API FETCH</h1> */}
      <ul className='ul-box'>
        {myapi.map(user => (
          <li key={user.id} className='name'>
      <img
  src={`https://picsum.photos/150?random=${user.id}`}
  width="265"
  height="200"
  alt="random"
/>
            <h3 className='content'>{user.name}</h3>
            <h2>{user.title}</h2>
            <p>{user.body}</p>
        
            <button onClick={() => handleClick(user.name)}>Click Me</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Myapi;

