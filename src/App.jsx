
import './App.css'
import ToDo from './todo';
import Fruit from './fruits'; 
import Counter from './counter';
import Users from './users';
import { Suspense } from 'react';
import IncreasesDecrease from './task-1';
import Countries from './countries/countries';



const fetchUser = fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json())

// const fetchUser = async() => {
//   const res = await fetch('https://jsonplaceholder.typicode.com/users');
//   return res.json();
// }
const countriesPromise = fetch('https://restcountries.com/v3.1/all?fields=name,capital,region,flags,independent,population')
.then(res => res.json())


function App() {

  // const userPromise = fetchUser()
 
  function btnHandler(){
    alert('I am clicked.')
  }

 const fruits = ['Mango','Apple','Banana']

  return (
    <>
    <h1>Hello test</h1>
    <Developer name='Sneha' tech='java'></Developer>
    <Developer name='Bina' tech='python'></Developer>
    <ToDo task="Learn React" isDone={true}></ToDo>
    <ToDo task="Learn JS" isDone={false}></ToDo>
    <ToDo task="Watching video" isDone={true}></ToDo>

    <Suspense fallback={<h4>Loading Suspense...</h4>}>
      <Users fetchUser={fetchUser}></Users>
    </Suspense>

    <button onClick={btnHandler}>Click me</button>
  {
    fruits.map(fruit => <Fruit fruit={fruit}></Fruit>)
  }
  <Counter></Counter>

  <IncreasesDecrease></IncreasesDecrease>

  <Suspense fallback={<h3>Loading..</h3>}>
    <Countries countriesPromise={countriesPromise}></Countries>
  </Suspense>

    </>
  )
}
function Developer (props) {
  return (
    <div style={{
     color:'darkblue'
    }}>
      <h3>Developer : {props.name}</h3>
      <p>Technology : {props.tech}</p>
    </div>
  )
}
export default App
