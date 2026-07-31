import Navbar from "../Navbar";
import Hero from "../Hero";
import Features from "../Features";
import Templates from "./Templates";
import Footer from "../Footer";


function Home() {

  return (

    <div className="bg-gray-50 min-h-screen">

      <Navbar />

      <Hero />

      <Features />

      <Templates />

      <Footer />

    </div>

  );

}


export default Home;