import { useEffect, useState } from 'react';
import './Homes.css';
import Card from './Card'

function Home() {

    const [movie,setmovie]=useState('batman');
    const [array,setarray]=useState([]);

    function handler(e){
    setmovie(e.target.value);
    }

    async function search(){
      if(movie===""){
      alert("Enter a valid movie name")
      return;
      }
        const response=await fetch(`https://www.omdbapi.com/?apikey=c9a1bfef&s=${movie}`);
        const data=await response.json();
        console.log(data.Response)
        if(data.Response ==='True'){
          setarray(data.Search);
        }
        else{
       setarray([]);
        }
        
        setmovie('');
    }

    useEffect(()=>{
     search();
    },[])


  return (
   <div className='container'>
    <h1>MovieSpace</h1>
    <div className='search_bar' >
    <input type="text" placeholder="Enter a movie"onChange={handler} value={movie}/>
    <button onClick={search}>SEARCH</button>
    </div>

    <div className='display_section'>

    {array.length!==0 ?
    (
    array.map((movie_data)=>{
     return <Card  data={movie_data} />
    }
    ))
    :
    (
      <p>NO results found</p>
    )
  }
   </div>

   </div>
  );
}

export default Home;