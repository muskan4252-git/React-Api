
import { useState } from 'react';
import './country.css'

const Country = ({country,handleVisitedCountry}) => {
// console.log(handleVisitedCountry)
const [visited,setVisited] = useState(false)

const visitedHandler = () => {
//    if(visited === true){
//     setVisited(false)
//    }
//    else{
//     setVisited(true)
//    }
setVisited(!visited)
handleVisitedCountry(country)
}

    return (
        <div className={`country ${visited && 'visited-bg'}`}>
            <h3>Name: {country.name.common}</h3>
            <p>Independent: {country.independent ? 'Free' : 'Not Free'}</p>
            <p>Population: {country.population}</p>
            <img src={country.flags.png} alt="" /> <br />
            <button onClick={visitedHandler}>{
            visited ? 'Visited' : 'Not Visited'    
                }</button>
        </div>
    );
};

export default Country;