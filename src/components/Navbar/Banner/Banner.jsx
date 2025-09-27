function Banner() {
  return (
    <div className="w-full py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
       
        <div className="relative h-60 rounded-xl overflow-hidden shadow-lg">
          
          <div className="flex h-full w-full">
           
            <img
              src="/src/assets/vector1.png"
              alt="In Progress"
              className="w-1/2 h-full object-cover"
            />
           
            <img
              src="/src/assets/vector1.png"
              alt="In Progress Mirrored"
              className="w-1/2 h-full object-cover transform scale-x-[-1]"
            />
          </div>
         
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/70 to-purple-400/70"></div>
          
          <div className="absolute inset-0 flex items-center justify-center text-center text-white">
            <div>
              <h2 className="text-4xl font-semibold">In Progress</h2>
              <p className="text-4xl font-bold mt-2">0</p>
            </div>
          </div>
        </div>

       
        <div className="relative h-60 rounded-xl overflow-hidden shadow-lg">
         
          <div className="flex h-full w-full">
            
            <img
              src="/src/assets/vector1.png"
              alt="Resolved"
              className="w-1/2 h-full object-cover"
            />
            
            <img
              src="/src/assets/vector1.png"
              alt="Resolved Mirrored"
              className="w-1/2 h-full object-cover transform scale-x-[-1]"
            />
          </div>
        
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/70 to-sky-600/70"></div>
          
          <div className="absolute inset-0 flex items-center justify-center text-center text-white">
            <div>
              <h2 className="text-4xl font-semibold">Resolved</h2>
              <p className="text-4xl font-bold mt-2">0</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Banner
