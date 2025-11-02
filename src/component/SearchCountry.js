import React from 'react'

export default function SearchCountry(props) {
    const searchCountry = (event) => {
        props.onSearchCountry(event);
      };
    
  return (
    <div className="search-box my-3">
      <input type="text" placeholder="Search Country" onChange={searchCountry} /><i className="bi bi-search p-2"></i>
    </div>
  )
}
