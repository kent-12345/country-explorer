import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page home">
      <h1>Welcome to Country Explorer</h1>
      <p>
        Browse countries from around the world, filter by region, and view
        real-time data powered by the REST Countries public API.
      </p>
      <Link to="/explore" className="btn">Start Exploring</Link>
    </div>
  );
}

export default Home;