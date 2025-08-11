import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const [nayoks, setNayoks] = useState([])
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setNayoks(data))

  }, [])


  //const nayoks = [{ name: 'Hero 1', age: 15 }, { name: 'Hero 2', age: 16 }, { name: 'Hero 3', age: 18 }, { name: 'Hero 4', age: 19 }, { name: 'Hero 5', age: 20 }, { name: 'Hero 6', age: 25 }]
  return (
    <div className="App">
      <MovieCounter></MovieCounter>
      {
        nayoks.map(nk => <Nayok name={nk.name} key={nk.id} age={nk.age}></Nayok>)
      }
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
      </header>
    </div>
  );


  function MovieCounter() {
    let [count, setCount] = useState(0);

    const handleClick = () => setCount(count + 1);
    return (
      <div>
        <button onClick={handleClick}>Add Movie</button>
        <h3>Numbers of Movies:{count} </h3>
        <MovieDisplay movies={count}></MovieDisplay>
        <MovieDisplay movies={count + 10}></MovieDisplay>
        <MovieDisplay movies={count}></MovieDisplay>
        <MovieDisplay movies={count}></MovieDisplay>
      </div>
    )
  }
  function MovieDisplay(props) {
    return <h4>Movies I have acted: {props.movies}</h4>
  }
  function Nayok(props) {
    const nayokStyle = {
      border: '2px solid purple',
      margin: '20px'
    }
    return (
      <div style={nayokStyle}>
        <h1>Ami Nayok-{props.name}</h1>
        <h3>I have done 5 movies {props.age || 30} Years</h3>
      </div>
    )
  }
}
export default App;
