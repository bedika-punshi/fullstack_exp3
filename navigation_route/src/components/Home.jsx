import homeimage from "../assets/home.jpg"; 
function Home() {
  return (
    <div className="page">
      <h1>Home</h1>
      <p>Welcome to the Home page.</p><img src={homeimage} alt="Home" className="home-img" />  
    </div>
  );
}

export default Home;
