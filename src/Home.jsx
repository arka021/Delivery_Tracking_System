import Navbar from './components/Navbar';
import TrackingSearch from './components/TrackingSearch';

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <h2>Track Your Delivery</h2>

        <p>Enter your tracking number to see your package status.</p>

        <TrackingSearch />
      </main>
    </>
  );
}

export default Home;
