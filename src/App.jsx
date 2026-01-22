import { useState } from 'react'
import butterflyLogo from './assets/butterfly.jpg'
import bowLogo from './assets/bow.jpg'
import flower1 from './assets/flower1.jpg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1><i>My sample page:</i></h1>
      <div>
        <div>
        
        </div>
        <div className="logo-container">
         <a href="https://share.google/AwsZoK4MdMFHPXpHu" target="_blank">
         <img src={butterflyLogo} className="logo" />
         </a>

       <a href="https://share.google/LRX8ue7KTsRT9J5Ew" target="_blank">
       <img src={bowLogo} className="logo" />
       </a>

      <a href="https://share.google/YkjshAm3qpOncFIwk" target="_blank">
      <img src={flower1} className="logo" />
     </a>
   </div>

      </div>
      <h1> <pre>Abstract 🦋  Accessories 🎀  Nature 🌸  </pre></h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
      <p className="read-the-docs">
        <strong>Click on the logos to learn more about it...</strong>
      </p>
    </>
  )
}

export default App
