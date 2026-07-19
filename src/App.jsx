import "./App.css";

function App() {
  const currentTime = new Date();
  return (
    <div className="container">
      <div className="box">
        <h1 className="app-heading">Bharat Clock</h1>
        <p>This is the clock that shows the time in Bharat at all the times.</p>
        <p>This is the current time : {currentTime.toLocaleString()} </p>
      </div>
    </div>
  );
}

export default App;
