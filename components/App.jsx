import { useState } from 'react'
import '../src/App.css'

function App() {

const [items, setItems] = useState([]);
const [text, setText] = useState("");

function addItem() {
  if (text.trim() === "") return;

  setItems(prev => [...prev, text]);
  setText("");
}


  return (
    <main className="list_main">
      <div className="list">
         <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Write new task here..."
        />
        <button onClick={addItem} className="addBtn">Add</button>
      </div>
      

    </main>
  )
}

export default App
