import './App.css'
import Greeting from "./components/Greeting";
import Message from "./components/Message";

function App() {
  return (
    <div>
      <Greeting name="Taras" />
      <Message text="React перший проєкт" />
    </div>
  );
}

export default App