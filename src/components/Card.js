import { useNavigate } from "react-router-dom";

function Card({data}) {
  const nav=useNavigate();
  function navfn(){
    nav(`/movies/${data.imdbID}`)
  }

  return (
    
  <div className="card" onClick={navfn}>
      <img src={data.Poster} alt={data.Title} />
      <div className="info-overlay">
        <h3>{data.Title}</h3>
        <p>{data.Year}</p>
      </div>
    </div>
  );
}

export default Card;