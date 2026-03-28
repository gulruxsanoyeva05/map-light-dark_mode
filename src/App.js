import logo from './logo.avif';
import moon from './moon.png';
import sun from './sun.png';
import './App.css';
import { useState } from 'react';

function App() {
const [yozuv, setYozuv] = useState("")
const [darkMode, setDarkMode] = useState(false)
const [write, setWrite] =useState(false)

const [menu, setMenu] = useState([
  {name:"Home"},
  {name:"Event"},
  {name:"Orders"},
  {name:"Broadcast"},
  {name:"Setting"}
])
function handleClick(name){
 setYozuv(name)
}

function handleClickDark(){
  setDarkMode(!darkMode)
  return
}
function modal(){
setWrite(!write)
}

  return (
    <div className={`border-2 w-full h-screen  ${darkMode ? "bg-white text-black" : "bg-black text-white"}`}>
         <div className='border-2 flex gap-10 bg-gray-400 text-white p-4 text-xl justify-between'>
       <div className='flex gap-10'>
       <img className='w-[80px] h-[80px] rounded-full' src={logo} alt="logo" />
           {
            menu.map((item) => 
              <button key={item.index} onClick={() => handleClick(item.name)}>{item.name}</button>
            )
           }
       </div>

            <div className='flex gap-4 mt-8 '>
            <img onClick={ handleClickDark} className={`w-[30px] h-[30px] rounded-full ${darkMode ? "hidden" : "" }` } src={moon} alt="moon" />
            <img onClick={handleClickDark} className={`w-[30px] h-[30px] rounded-full ${darkMode ? "" : "hidden" }` }  src={sun} alt="sun" />
           
            <img onClick={modal} className='w-[30px] h-[30px] rounded-full ' src={logo} alt="logo" />
              
        
            </div>
         </div>
         <div className=' flex justify-between'>
      <div>    <h1 className='border-b-2 text-4xl mt-4 w-[500px] mx-24'>{yozuv } </h1></div>
          <div className={`${write ? "" : "hidden"} relative border-2 p-4 bg-white text-black  w-[150px] rounded-xl` } >
                  <p >Home</p>
                  <p>Event</p>
                  <p>Orders</p>
                  <p>Broadcast</p>
                  <p>Setting</p>
                </div>
         </div>
    </div>
  );
}

export default App;
