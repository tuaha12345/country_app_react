import React from 'react'
import { v4 as uuidv4 } from 'uuid';
import ChildCountry from './ChildCountry';
export default function ParentCountry(props) {
    const countries = props.countries;
  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        {countries.map((country) => (
            <ChildCountry key={uuidv4()} country={country} onDeleteCountry={props.onDeleteCountry}/>
        ))}
        </div>
    </div>
  )
}
