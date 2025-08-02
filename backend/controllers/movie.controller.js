import { fetchFromTMDB} from '../services/tmdb.service.js';


export async function getTrendingMovie(req, res) {
    try {
        const data = await fetchFromTMDB("https://api.themoviedb.org/3/trending/movie/day?api_key=0827d419b666a67cd5434ba2fce5dc4b");
        const randomMovie =  data.results[Math.floor(Math.random() * data.results?.length)];

        res.json({ success: true, content: randomMovie });
    
    }catch (error) {
        console.error(error)
        res.status(500).json({ success: false, message:"Internal server error"});
        

    }
}

export async function getMovieTrailers(req, res){
    const { id } = req.params;
    try{
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=0827d419b666a67cd5434ba2fce5dc4b`);
        res.json({success: true, trailers: data.results})

    } catch (error){
        if (error.message.includes("401")) {
            return res.status(401).json({ success: false, message: "Unauthorized: Invalid or missing TMDB API key" });
        }
        if (error.message.includes("404")){
            return res.status(404).send(null);
        }

        res.status(500).json({ success: false, message: "Internal server error"});
        //console.log(error)

    }
}

export async function getMovieDetails(req, res){
    
    const {id} = req.params;
    try{
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${id}?api_key=0827d419b666a67cd5434ba2fce5dc4b`)

        res.status(200).json({ success: true, content: data});
    } catch (error) {
        if (error.message.includes("404")) {
            return res.status(404).send(null);
            
        }
        console.log(error)
        res.status(500).json({ success: false, message: "Internal server error"});
    }
}

export async function getSimilarMovies(req, res){
    
    const {id} = req.params;
    try{
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${id}/similar?`)

        res.status(200).json({ success: true, similar: data.results});
    } catch (error) {
        res.status(500).json({ success: false, message: "Internal server error"});
    }
}


// export async function getCategory (req, res){
//     const { category } = req.params;

//     try{
//         const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${category}?`)
//         res.status(200).json({ success: true, content: data.results });

//     } catch (error) {
//         res.status(500).json({ success: false, message: "Internal server Error"});
//         console.log(error)

//     }

// }
export async function getCategory(req, res) {
    //const { category } = req.params;
    const apiKey = process.env.TMDB_API_KEY; // Make sure this is set in your environment!

    try {
        const url = ("https://api.themoviedb.org/3/movie/popular?api_key=0827d419b666a67cd5434ba2fce5dc4b");
        const data = await fetchFromTMDB(url);

        res.status(200).json({ success: true, content: data.results });
    } catch (error) {
        if (error.message.includes("404")) {
            return res.status(404).json({ success: false, message: "Category not found" });
        }
        res.status(500).json({ success: false, message: "Internal server Error" });
        
    }
}
