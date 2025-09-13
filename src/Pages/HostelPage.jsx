

const hostels = [
  {
    name: "Brunei Complex",
    description: "This is an ultra-mordern 6-block hostel facility with a total capacity of about 2128 beds.",
    image: "hall-1.jpg"
  },
  {
    name: "Baby Brunei",
    description: "This is a standard 4-block hostel facility with a total capacity of about 932 beds",
    image: "hall-2.jpg"
  },
  {
    name: "Hall 7",
    description: "This is a standard 4-block hostel facility with a total capacity of about 953 beds",
    image: "hall-3.jpg"
  }
];



export const HostelPage = () => {
  return (
    <main className="text-black bg-white h-160 w-screen">

          <div className="min-h-105 bg-gray- flex flex-wrap justify-center  gap-6">
      {hostels.map((hostel, index) => (
        <div
          key={index}
          className="relative w-90 h-100  overflow-hidden shadow-lg cursor-pointer group"
        >
         
          <img
            src={hostel.image}
            alt={hostel.name}
            className=" object-cover transition-transform duration-500 group-hover:scale-110"
          />
 
          <div className="absolute bg-gray-200 text-black h-40 text-center p-4 flex flex-col gap-2 transition-all duration-500 group-hover:bottom-0">
            <h3 className="text-lg ">{hostel.name}</h3>
            <p className="text-sm text-gray-500">{hostel.description}</p>
            
          </div>   


        </div>
      ))}
    </div>
            <button className=" bg-amber-600 mt-20 text-white">VIEW MORE</button>

    </main>
  
  )
}
