
import dayjs from 'dayjs';
import { useEffect,useState } from 'react';
import './App.css'

function App() {
  console.log(dayjs().format('MMMM D'));
  const a=10;
  const b=8;
  const shipping_cost=5;
  const total_cost=a+2*b;
  console.log("total cost is"
     ,total_cost);
     const [time,setTime] =useState(dayjs().format('HH:mm:ss'));
     useEffect(()=>{
       const intervalID=setInterval(()=>{
          setTime(dayjs().format('HH:mm:ss'));
       },1000)
     })
  return (
    <>
      <button>Good job!</button>
      <p>My name is guvvala karthik</p>
      <h2>Cotton Socks</h2>
      <h3>price: <p> 10$</p></h3>
      <button> add to cart</button>
      
      <p>cost of socks: {a}</p>
      <p>cost of tshirt:{b}</p>
      <p>total cost is {total_cost} </p>
      <p>total cost including shipping is {total_cost+shipping_cost}</p>
      <p>today date is : {dayjs().format('MMMM D') } and time is : {time}</p>
      
    </>
  );
    
}

export default App
