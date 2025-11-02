import React from 'react'

export default function ChildCountry(props) {
  const { country } = props;
  const DeleteCountry = () => {
    props.onDeleteCountry(country.name.common);
  }
  return (

        <div className="col-lg-4 col-md-6 col-sm-12 mb-4 d-flex justify-content-center">
            <div className="card" style={{ width: '18rem' }}>
            <img src={country.flags.png} alt={country.name.common} style={{ height: '150px', width: '100%' }} />
            <div className="card-body">
            <h5 className="card-title text-center text-primary">{country.name.common}</h5>
            <p className="card-text">Capital: {country.capital}</p>
            <p className="card-text">Region: {country.region}</p>
            <p className="card-text">Population: {country.population}</p>
            <p className="card-text">Area: {country.area} km²</p>
            <p className="card-text">Languages: {Object.values(country.languages).join(", ")}</p>
            </div>
            <button className="btn btn-primary mb-3 mx-3" onClick={DeleteCountry}>Delete</button>
            </div>
        </div>

  )
}
