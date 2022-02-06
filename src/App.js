import './App.css';


function App() {

  const handleSearch = (e) => {
    e.preventDefault();
}
  return (
    <div className="App">
      <header className="App-header">
      <img src="https://http2.mlstatic.com/ui/navigation/4.5.0/mercadolibre/logo__large_plus@2x.png" alt="Mercado Libre"/>;
      <form onSubmit= {handleSearch}>
              <input 
                type="text"
                placeholder="Find your product..."
                className="form-control"
                name="searchText"
                autoComplete="off"
               />
               <button
                  type="submit"
                  className="btn m-3 btn-block btn-inline-primary"
              > Search...
               </button>
      </form>
          
      </header>
    </div>
  );
}

export default App;
