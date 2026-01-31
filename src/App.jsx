
import { useState } from "react"

function App(){
  const [todos, setTodos] = useState([{
    id:1,
    title:"Learn React",
    description:"Learn React is a JS library"
  },
  {
    id:2,
    title:"Learn Vue",
    description:"Learn Vue is a JS framework" 
  },{
    id:3,
    title:"Learn Angular",
    description:"Learn Angular is a TS framework"
  }])
function addTodo(){     //ya toh iterate krdo
  setTodos([...todos,{ //....todos, mtlb till akhir tk 
    id: 4,        // yha akhir define krdo
    title: Math.random(),
    description: Math.random()
  }])
}

return (
  <div>
    <button onClick={addTodo}>Add a todo</button>
       {todos.map(todo => <Todo key={todo.id} title={todo.title} description={todo.description} />)}
   </div>
  
   
  )}

function Todo({title, description}) {
  
 return (
  <div>
    <h1>
      {title}
    </h1>
    <h5>{description}</h5>
  </div>
  )


  
}
export default App;