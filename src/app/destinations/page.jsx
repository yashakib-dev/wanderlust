import { Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { TbExternalLink } from "react-icons/tb";

const DestinationsPage = async () => {
  const res = await fetch("http://localhost:5000/destination");
  const destinations = await res.json();
  console.log(destinations);


  return (
    
    <div className=" max-w-7xl mx-auto my-10">
      <h2 className="mb-10 text-2xl font-bold">All Destinations</h2>
      <div className="grid grid-cols-4 gap-4">
        {destinations.map((destination) => {
          return (
            <div key={destination._id} className="space-y-1 shadow-sm border rounded-lg">
              <Image
                src={destination.imageUrl}
                alt="Sport"
                width={800}
                height={600}
                className="w-full h-50 rounded-t-lg"
              ></Image>
              <div className="p-2 space-y-1">
                <p>{destination.destinationName}</p>
               <div className="flex justify-between text-sm text-black/50">
                <p>{destination.country}</p>
                <p>{destination.category}</p>
               </div>
               <p className="font-bold text-xl">${destination.price}</p>
               <Link href={`/destinations/${destination._id}`}><Button  className='text-[#15A1BF] bg-transparent hover:bg-gray-200 w-30 h-8 text-xs'><TbExternalLink />View Details</Button></Link>
              </div>
              
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DestinationsPage;
