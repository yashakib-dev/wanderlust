import Image from "next/image";
import Link from "next/link";
import { CgProfile } from "react-icons/cg";
const Navbar = () => {
  return (
    <div className="border shadow-sm">
      <div className="flex justify-between max-w-7xl mx-auto my-6 font-medium items-center">
        <ul className="flex gap-6">
         <li><Link href={'/'}>Home</Link></li>
         <li><Link href={'/destinations'}>Destinations</Link></li> 
         <li><Link href={'/my-bookings'}>My Bookings</Link></li> 
          <li><Link href={'/add-destinations'}>Add Destinations</Link></li> 
        </ul>
        <div className="text-3xl font-bold text-[#15A1BF]">Wanderlust</div>
        <ul className="flex gap-4 items-center">
          <li><Link href={'/profile'} className="flex gap-1 items-center">
            <CgProfile /> Profile
          </Link></li>
         <li> <Link href={'/login'}>Login</Link></li>
          <li><Link href={'/signup'}>Signup</Link></li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
