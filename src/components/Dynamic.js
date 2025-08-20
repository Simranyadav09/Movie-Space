import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";

function Dynamic() {
  const { movie_id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [Date, setDate] = useState('');
  const [Genre, setGenre] = useState('');
  const [Plot, setPlot] = useState('');
  const [imdbRating, setImdbRating] = useState('');
  const [Language, setLanguage] = useState('');
  const [BoxOffice, setBoxOffice] = useState('');
  const [image, setImage] = useState('');
  const [link, setLink] = useState('');

  async function movie_info() {
    const response = await fetch(`https://www.omdbapi.com/?apikey=c9a1bfef&i=${movie_id}&plot=full`);
    const data = await response.json();
    console.log(data);
    setTitle(data.Title);
    setGenre(data.Genre);
    setPlot(data.Plot);
    setDate(data.Released);
    setImdbRating(data.imdbRating);
    setLanguage(data.Language);
    setBoxOffice(data.BoxOffice);
    setImage(data.Poster);
    setLink(`https://www.imdb.com/title/${data.imdbID}/`);
  }

  useEffect(() => {
    movie_info();
  }, [movie_id]);

  function back() {
    navigate('/');
  }

  return (
    <div className="container">
      <h1>{title}</h1>

      <button onClick={back}>Back to Home</button>

      <div className="dynamic_container">
        <div className="poster">
          <a href={link} target="_blank" rel="noopener noreferrer">
            <img src={image} alt="Poster" />
          </a>
        </div>

        <div className="details">
          <p><strong>Release:</strong> {Date}</p>
          <p><strong>Genre:</strong> {Genre}</p>
          <p><strong>Plot:</strong> {Plot}</p>
          <p><strong>Language:</strong> {Language}</p>
          <p><strong>IMDB Rating:</strong> {imdbRating}</p>
          <p><strong>Box Office Collection:</strong> {BoxOffice}</p>
        </div>
      </div>
    </div>
  );
}

export default Dynamic;
