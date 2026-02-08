import './App.css';

function App() {
  return (
    <div className="App m-5 ">
      
          
      <div className="row g-4 ">
        <div className="col-md-6 ">
          <img src="public/logotixxos.png" alt="Bootstrap Logo" className="logo1 mx-auto d-block" />
          <h1 className="text-white mb-5">
            Hello, Welcome Back to TIXxOS!
          </h1>
          
          <form>
            <div className="mb-3">
              <label htmlFor="exampleInputEmail1" className="form-label text-white">Email address</label>
              <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
             </div>
            <div className="mb-3">
              <label htmlFor="exampleInputPassword1" className="form-label text-white">Password</label>
              <input type="password" className="form-control" id="exampleInputPassword1" />
            </div>
             <p className='text-white'>You do not have an account? <a href="#/signup" className="text-warning">Sign up</a></p>
            <button type="submit" className="btn btn-primary">Submit</button>
            <div className="d-flex justify-content-center mt-3">
              <button type="button" className="btn p-3 mx-2 bg-white border rounded-3 d-inline-flex align-items-center justify-content-center" aria-label="Imagen 1">
                <img src="https://i.pinimg.com/1200x/c8/b8/12/c8b8129127bada9fa699aeba388b3b2b.jpg" alt="Imagen 1" style={{width:32, height:32}} />
              </button>
              <button type="button" className="btn p-3 mx-2 bg-white border rounded-3 d-inline-flex align-items-center justify-content-center" aria-label="Imagen 2">
                <img src="https://i.pinimg.com/736x/e7/c1/54/e7c15488d7a9ef341d79bbe19c5bac30.jpg" alt="Imagen 2" style={{width:32, height:32}} />
              </button>
            </div>
          </form>
        </div>
        <div className="col-md-6 image-container">
          <img className="img-responsive" src="https://i.pinimg.com/1200x/0d/30/9b/0d309bbc802545f9ef289357a3179b89.jpg" alt="Bootstrap Logo" />
        </div>
      </div>
    </div>
  );
}

export default App;
