// import axios from 'axios';
// import { ENV_VARS } from '../config/envVars.js';
// export const fetchFromTMDB = async (url) => {

//     const options = {
//         headers: {
//          accept: 'application/json',
//          Authorization: 'Bearer' + process.env.TMDB_API_KEY,
//         },
//     };

//     const response = await axios.get(url, options)

//     if(response.status !== 200) {
//         throw new Error('Failed to fetch data from TMDB' + response.statusText)
//     }

//     return response.data;
// }

import axios from 'axios';
 import { ENV_VARS } from '../config/envVars.js';

export const fetchFromTMDB = async (url) => {
    try {
        const response = await axios.get(url, {
            headers: {
                accept: 'application/json',
                Authorization: 'Bearer ' + process.env.TMDB_API_KEY
            }
        });

        if (response.status !== 200) {
            throw new Error('Failed to fetch data from TMDB: ' + response.statusText);
        }

        return response.data;
    } catch (error) {
        throw new Error('Error fetching from TMDB: ' + error.message);
    }
};
