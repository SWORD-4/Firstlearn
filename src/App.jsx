import {useState} from 'react'


const Hey = ({title}) =>{
  const [hasLiked , setLiked] = useState(false);

  return(<div className="hey">
    <h1> {title} </h1>
    <button onClick={() => setLiked(!hasLiked)}>
      {hasLiked ? "yes" : "No"}
    </button>
  </div>)
}

function App() {
  
  return (
    <>
      <Hey title ="Star wars"/>
      <Hey title = "avengers" />
    </>
  )
}

export default App
