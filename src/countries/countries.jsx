import React, { use, useState } from 'react';
import Country from './country';
import './country.css'

const Countries = ({countriesPromise}) => {

    const [visitedCountry,setVisitedCountry] = useState([])

    const handleVisitedCountry = (country) => {
        const newVisited = [...visitedCountry,country]
        setVisitedCountry(newVisited)
    }

    const countries = use(countriesPromise);
    

    return (
        <div>
            
            <h2 style={{color:'darkblue'}}>Countries All Over The World: {countries.length}</h2>

            <h3>Countries so far: {visitedCountry.length}</h3>
            <ol>
                {
                    visitedCountry.map(country => <li>{country.name.common}</li>)
                }
            </ol>
            <div className='grid'>
                {
                countries.map(country =><Country 
                    country={country}
                    handleVisitedCountry={handleVisitedCountry}
                    ></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;