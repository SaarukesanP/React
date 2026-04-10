import Card from "./components/Card.jsx";
import Header from "./components/Header.jsx"; 
import Hero from "./components/Hero.jsx";

function App() {

  return (
    <>
      <Hero />
      <Header />
      <h1 className='text-6xl text-blue-600 dark:text-sky-400 border-2 p-4 rounded-xl'>dbjvkdjvbdkvj</h1>



      <div className="flex gap-4">

        <Card
          title="Buy Python for Free" 
          description="djndkvjnvkjnv" 
          buttonText="Buy Now"
          imageUrl="https://images.unsplash.com/photo-1775479718331-d96bdff51c2f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"  
        />
        <Card
          title="Buy Javascript for Free" 
          description="sdjcbsdcjsdcknsdcknsdkcnskdcnsk" 
          buttonText="Buy Tomorrow" 
          imageUrl="https://images.unsplash.com/photo-1773085267084-4b09ba258636?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        />



      </div>


    </>
  )
}

export default App
