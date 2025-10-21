import { useState} from'react';

export default function MovieSelector(){
    const [selectedGenre, setSelectedGenre] = useState('')
    const [isLoading, setIsLoading] = useState(false);
    const [ error, setError] = useState("");
    const [ movies, setMovies] = useState([])

    const moviesData = {
        Action: ["Bad Boys", "Batman", "The GodFather", "Inception"],
        Drama: ["Forest Gump", "A Beatiful Lie", "Lonely Planet", "Lost Husband"],
        Comedy: ["The Hangover", "Step Brothers", "Legally Blond", "Happy Gilmore"]

    }
    function fetchMovie(){
        if(!selectedGenre){
            setError("Please select a genre from the list")
            return;
        }
        setError("")
        setIsLoading(true);
        setTimeout(()=>{
            setMovies(moviesData[selectedGenre]);
            setIsLoading(false);
        }, 1000)
    }
    return(
        <div>
            <h1 style={{color: "red"}}>Select Your Movie</h1>
            <select
                value={selectedGenre} onChange={(e)=>setSelectedGenre(e.target.value)}>
                <option value=''>Select Genre</option>
                <option value="Action">Action</option>
                <option value="Drama">Drama</option>
                <option value="Comedy">Comedy</option>

                </select>
                <button onClick={fetchMovie}>Fetch Movies</button>
                {isLoading && <p>Loading...</p>}
                {error && <p style={{color:"red"}}>{error}</p>}

                {movies.length>0&& (
                    <ul>
                        {movies.map ((movie, index)=>(
                            <li key ={index}>{movie}</li>
                        ))}
                    </ul>
                )}
        </div>
    )


}
