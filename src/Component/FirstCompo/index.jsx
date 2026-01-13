import React, {useState} from 'react'

const FirstCompo = ({ img, para, button, h1 }) => {
    const [state, setstate] = useState('');

  return (
    <div className='card'>
      <img src={img}/>  
      <h1>{h1}</h1>
      <p>{para}</p>
      <h1>{state}</h1>
      <button onClick={ () => { setstate('change value')}}>{button}</button>
    </div>
  )
}

export default FirstCompo
