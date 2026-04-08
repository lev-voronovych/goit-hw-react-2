import Greeting from './components/Greeting/Greeting'
import Message from './components/Message/Message'
import OnButtonClick from './components/OnClick/OnClick'
import './App.css'

function App() {
  const name = "Павло"
  
  const text = "просто повідомлення"

  function OnClick() {
    console.log("click!!!");
    
  }

  return (
    <>
      <Greeting name={name} />
      <Message text={text} />
      <OnButtonClick onclick={ OnClick} />
    </>
  )
}

export default App
