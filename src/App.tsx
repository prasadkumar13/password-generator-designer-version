import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

export function App() {
  return (
    <div className="min-h-screen bg-bg-base selection:bg-brand-green selection:text-black">
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  );
}

export default App;
