import { EditDetails } from "@/components/EditDetails";
import { Button, FieldError, Input, Label, TextField } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { BsCalendarDate } from "react-icons/bs";
import { FaArrowLeftLong } from "react-icons/fa6";
import { IoLocationOutline } from "react-icons/io5";
import { TiTick } from "react-icons/ti";

const DestinationsDetailsPage = async ({ params }) => {
  const { id } = await params;

  const res = await fetch(`http://localhost:5000/destination/${id}`);
  const destination = await res.json();
  console.log(destination);

  return (
    <div className="max-w-7xl mx-auto min-h-screen">
     <div className="flex justify-between items-center">
         <Link href={"/destinations"} className="flex items-center gap-2 my-5">
        <FaArrowLeftLong />
        Back to Destinations{" "}
      </Link>

      <EditDetails></EditDetails>
     </div>

      <div className="flex">
        <div>
          <Image
            src={destination.imageUrl}
            alt="Image"
            width={1600}
            height={800}
            className="w-400 h-100 mb-4"
          ></Image>

          <div className="flex justify-between gap-8">
            <div className="space-y-1 w-9/12">
              <p className="flex items-center text-sm">
                <IoLocationOutline />
                {destination.country}
              </p>
              <p className="text-3xl font-bold">
                {destination.destinationName}
              </p>

              <p>{destination.category}</p>
              <p className="font-bold text-2xl">${destination.price}</p>
              <p className="flex items-center gap-2 mt-6">
                <BsCalendarDate />
                {destination.duration}
              </p>
              <p>Departure Date :{destination.departureDate}</p>
              <p className="text-2xl font-semibold mt-6">Overview</p>
              <p>{destination.description}</p>
            </div>

            <div className="border w-3/12 p-6">
              <p className="text-sm">Starting from</p>
              <p className="text-2xl font-bold text-[#15A1BF]">${destination.price}</p>
              <p className="text-sm">per person</p>
              <div className="md:col-span-2 ">
                <TextField name="departureDate" type="date" isRequired>
                  
                  <Input type="date" className="rounded-2xl" />
                  <FieldError />
                </TextField>
              </div>
              <br />
              <hr /> <br />
              <Button className='mb-2 bg-[#15A1BF]' >Book Now</Button>
              <div className="text-sm">
                <p className="flex items-center gap-1"><TiTick />Free cancellation up to 7 days</p>
                <p className="flex items-center gap-1"><TiTick />Travel insurance included</p>
                <p className="flex items-center gap-1"><TiTick />24/7 customer support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationsDetailsPage;
