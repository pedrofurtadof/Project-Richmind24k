import { useEffect, useState } from 'react'
import './App.css'
import Buscar from './components/Buscar.jsx'
import Spinner from './components/Spinner.jsx'
import Card from './components/Card.jsx'
import { useDebounce } from 'react-use'
 
 
 
const Cartao = ({título}) => {
  const [curtiu, setCurtiu] = useState(false);
  const [contagem, setContagem] = useState(0);
  useEffect(() => {
    console.log(`${título} foi curtido: ${curtiu}`);
  }, [curtiu]);
  return(
    <div className="text-3xl underline text-red-500" onClick={()=> setContagem(contagem + 1)}>
      <h2>{título}</h2>
      <h2>{contagem}</h2>
      <button onClick={() =>setCurtiu(!curtiu)}>
        {curtiu?  "❤️" : "🤍"}
      </button>
    </div>
  )
}
 
const App = () => {
  const [termoBusca, setTermoBusca] = useState("");
  const [errorMessage, setErrorMessage] = useState('');
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debouncedTerm, setDebouncedTerm] = useState('');
 
  useDebounce( () => setDebouncedTerm(termoBusca), 500, [termoBusca])
 
  const API_TOKEN = import.meta.env.VITE_TMDB_API_TOKEN;
  const API_URL_BASE = 'https://api.themoviedb.org/3';
  const API_OPCOES= {
    method:'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${API_TOKEN}`
    }
  }
 
 
  const fetchMovies = async (query = "") => {
    setIsLoading(true);
    setErrorMessage("");
    try{
      const endpoint = query?
      `${API_URL_BASE}/search/movie?query=${query}`
      : `${API_URL_BASE}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(endpoint, API_OPCOES);
        if(!response.ok){
          throw new Error('Erro na requisição.');
        }
 
        const data = await response.json();
 
        if(data.Response == "False"){
          setErrorMessage(data.Error || "Falha ao consultar filmes");
          setMovielist([]);
          return;
        }
 
        setMovieList(data.results || []);
 
    } catch(error){
      console.error(`Erro ao buscar filme: ${error}`);
      setErrorMessage('Erro ao buscar filmes. Favor tentar mais tarde.');
    } finally {
      setIsLoading(false);
   
    }
 
  }
 
  useEffect(()=>{
    fetchMovies(termoBusca);
  }, [termoBusca]);
 
  return(
    <main>
    <div className="pattern"/>
    <div className='wrapper'>
      <header>
        <img src="./hero.png" alt="Banner do Herói"/>
        <h1>
          Encontre Os <span className="text-gradinet">Filme</span> que você vai gostar
        </h1>
      </header>
    {<Buscar termoBusca={termoBusca} setTermoBusca={setTermoBusca}/>}
    <h1 className="text-white">{termoBusca}</h1>
    <section className="all-movies">
      <h2 className= "mt-[40px]">Todos os filmes</h2>
      {isLoading?(
        <Spinner />
      ): errorMessage? (
        <p className= "text-red-500">{errorMessage}</p>
      ): (
        <ul>
          {movieList.map((movie) => (
            <Card movie={movie}/>
          ))}
        </ul>
      )}
     
    </section>
 
    </div>
    </main>
 
 
  )
}
 
export default App
 