import MovieCard from "./moviecard"
import { useState ,useEffect, use} from "react"
import './assets/Home.css'
import { searchMovies, getPopularMovies } from "./services/api"
function Home(){
    const[searchQuery,setSearchQuery] = useState("")
    const[movies,setMovies] = useState([])
    const[error,setError]= useState(null)
    const[loading,setLoading] = useState(true)

    useEffect(()=>{
      const loadPopularMovies = async()=>{
        try{
          const popularMovies = await getPopularMovies()
          setMovies(popularMovies)
        }catch(err){
          console.log(err)
          setError("Failed to load movies")
        }
        finally{
          setLoading(false)
        }
      }
      loadPopularMovies()
    },[])

  const handleSearch = () =>{
    alert(searchQuery)
  }

return(
<div className="home">

<form className="search-form">
  <input onSubmit={handleSearch} 
   placeholder="Search for a movie"
   value={searchQuery}
   className="search-input"
   onChange={(e)=>setSearchQuery(e.target.value)}// to change the value of input while typing.
  />
  <button type="submit" className="search-button" onClick={handleSearch}>Search</button>
</form>

  <div className="movies-grid">
    {movies.map((movie)=>{
      return( <MovieCard movie = {movie} key={movie.id}/>)
    })}
  </div>
</div>
)
}
export default Home