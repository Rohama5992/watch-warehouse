import { motion } from "framer-motion";

const Home = () => {
  return (
    <div className="p-6">
      <motion.div 
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-12 rounded-xl mb-6"
        initial={{opacity:0, y:-50}}
        animate={{opacity:1, y:0}}
        transition={{duration:1}}
      >
        <h1 className="text-4xl font-bold mb-2">Luxury Watches Collection</h1>
        <p className="text-lg">Explore our exclusive 15+ luxury watch collection with amazing deals.</p>
      </motion.div>
    </div>
  )
}

export default Home;