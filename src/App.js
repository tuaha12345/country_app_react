import logo from './logo.svg';
import './App.css';
import React,{useEffect,useState} from 'react';
import ParentCountry from './component/ParentCountry';
import SearchCountry from './component/SearchCountry';
import 'bootstrap-icons/font/bootstrap-icons.css';


function App() {
  const [countries, setCountries] = useState([]);
  const [Allcountries, setAllCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState(null);
 
  useEffect(() => {
      setTimeout(() => {
              const fetchCountries = async () => {
              try {
                const response = await fetch('https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,languages,area');
                const data = await response.json();
                // console.log(data);
                setCountries(data);
                setAllCountries(data);
                setLoading(false);
              } catch (error) {
                console.error(error);
                setErrors(error.message);
                setLoading(false);
              }
            };
            
            fetchCountries();
      }, 1000);

  }, []);

  const searchCountry = (event) => {
    const searchText = event.target.value.toLowerCase();
    const filteredCountries = Allcountries.filter((country) =>
      country.name.common.toLowerCase().includes(searchText)
    );
    setCountries(filteredCountries);
  }

  const DeleteTheCountry = (countryName) => {
    const updatedCountries = Allcountries.filter((country) => country.name.common !== countryName);
    setCountries(updatedCountries);
    setAllCountries(updatedCountries);
  }

  return (
    <div className="App m-4">
      <h1>Welcome to Our Country App Project</h1>
      <div>
      <SearchCountry onSearchCountry={searchCountry} />
      {loading && <div><div className="spinner-border text-success" role="status"></div><span> Loading...</span></div>}
      {errors && <div className="alert alert-danger" role="alert">{errors}</div>}
      {!loading && !errors && <ParentCountry countries={countries} onDeleteCountry={DeleteTheCountry}/>}
      </div>
      

    </div>
  );
}

export default App;
