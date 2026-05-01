import {format} from 'date-fns';
import './App.css';

function App() {
  return (
    <div className="clock-container">
    <p className="clock-time">{format(new Date(), "yyyy-MM-dd HH:mm:ss")}</p>
    </div>
  );
}

export default App;
