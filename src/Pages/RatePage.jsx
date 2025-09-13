import { FaPhoneAlt } from 'react-icons/fa';
import { IoMdTime } from 'react-icons/io';
import { IoLocation } from 'react-icons/io5';

const RatePage = () => {
  const room =[
    {people: "Residents", price: 5, color: "bg-gray-800", btn: "bg-orange-500" },
    {people: "Non-Residents", price: 10, color: "bg-gray-800", btn: "bg-gray-800" },
  ];



  const rooms = [
    { people: "2 in a Room", price: 35, color: "bg-gray-800", btn: "bg-orange-500" },
    { people: "3 in a Room", price: 40, color: "bg-orange-500", btn: "bg-gray-800" },
    { people: "4 in a Room", price: 50, color: "bg-gray-800", btn: "bg-orange-500" },
  ];

  return (
    <main className="text-black bg-gray-50 min-h-screen w-screen">

      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-200 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Accommodation Rates</h2>
        </div>
        <h3 className="text-lg text-gray-600 mb-10 ">Rates for Individuals</h3>

        <div className='flex gap-15 mt-10'>
        <main className='border border-white rounded-2xl w-90 h-70 bg-white shadow'>
         <div className='border border-gray-400 h-40 bg-orange-500 text-white rounded-lg'>
          <p className='mt-10'>Residents{room.people}</p>
          <hr className='mt-1 w-70 ml-9'/>
          <p className='flex ml-30 mt-5'>GH₵{room.price} <h1>5</h1> .00 /night</p>
         </div>
          <div>
          <button className='text-white w-30 hover:shadow-lg hover:scale-105'> Book</button>
          </div>
        </main>

        <main className='border border-white rounded-2xl w-90 h-70 bg-white shadow'>
         <div className='border border-gray-400 h-40 bg-gray-800 text-white rounded-lg'>
          <p className='mt-10'>Non-Residents{room.people}</p>
          <hr className='mt-1 w-70 ml-9 text-gray-400'/>
          <p className='flex ml-30 mt-5'>GH₵{room.price}   <h1>10</h1>.00/ night </p>
         </div>
          <div>
          <button className='text-white w-30 hover:shadow-lg hover:scale-105'> Book</button>
          </div>
        </main>
        </div>

      <h3 className="text-lg text-gray-600 mb-10 mt-10">Rates for Groups</h3>
      <div className='flex gap-10 '>
      <div className='border border-white rounded-2xl w-90 h-70 bg-white shadow'>
      <div className='border border-gray-400 h-40 bg-gray-800 text-white rounded-lg'>
      <p className='mt-10'> 2 in Room{rooms.people}</p>
      <hr className='mt-1 w-70 ml-9 text-gray-500'/>
      <p className='flex ml-30 mt-5'>GH₵{rooms.price} <h1>35</h1>.00 /night</p>
      </div>
       <button className='text-white w-30 hover:shadow-lg hover:scale-105'> Book</button>

      </div>
      <div className='border border-white rounded-2xl w-90 h-70 bg-white shadow'>
      <div className='border border-gray-400 h-40 bg-orange-500 text-white rounded-lg'>
      <p className='mt-10'> 3 in Room{rooms.people}</p>
      <hr className='mt-1 w-70 ml-9 text-gray-200'/>
      <p className='flex ml-30 mt-5'>GH₵{rooms.price} <h1>40</h1>.00 /night</p>
      </div>
       <button className='text-white w-30 hover:shadow-lg hover:scale-105'> Book</button>

      </div>
      <div className='border border-white rounded-2xl w-90 h-70 bg-white shadow'>
      <div className='border border-gray-400 h-40 bg-gray-800 text-white rounded-lg'>
      <p className='mt-10'> 4 in Room{rooms.people}</p>
      <hr className='mt-1 w-70 ml-9 text-gray-500'/>
      <p className='flex ml-30 mt-5'>GH₵{rooms.price} <h1>50</h1>.00 /night</p>
      </div>
       <button className='text-white w-30 hover:shadow-lg hover:scale-105'> Book</button>

      </div>
      </div>

     

  
      </div>
        <div className="flex border-white bg-white justify-center gap-30 text-left h-60 w-screen p-15">
          <h2 className="font-extrabold mt-5">contact</h2>
          <ul>
            <IoLocation />
            <h2 className="font-extrabold">Visit Us</h2>
            <li>GUSSS Secretariat,</li>
            <li>Behind Old Brunei.</li>
          </ul>

          <ul>
            <IoMdTime />
            <h2 className="font-extrabold">Working Hours</h2>
            <li>Mon - Fri : 8:00 AM - 5:00 PM</li>
            <li>Sat - Sun : Closed</li>
          </ul>

          <ul>
            <FaPhoneAlt />
            <h2 className="font-extrabold">Office Lines</h2>
            <li>+233 243 566 586</li>
            <li>+233 322 060 476</li>
          </ul>
        </div>
      
      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-gray-500 sm:px-6 lg:px-8 text-center">
          <p>&copy; Copyright © 2021 Ghana Universities Staff Superannuation Scheme (GUSSS) Hostels</p>
          <p>Holiday Hire Online Application. All Rights Reserved.</p>
        </div>
      </footer>
    </main>
  );
};

export default RatePage





















 