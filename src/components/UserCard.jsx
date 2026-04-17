import Image from "next/image";
import Link from "next/link";
import { IoIosAdd } from "react-icons/io";


const UserCard = ({ data }) => {
    return (
        <div>

            <div className="shadow-sm flex flex-col gap-2 justify-center items-center p-6 rounded-sm">
                <Image src={data.picture} alt="Picture of the author" width={100} height={100} />
                <Link  href={`/${data.id}`}><div><span className="font-bold text-2xl">{data.name}</span></div></Link>
                <div><span className="text-sm">{`${data.days_since_contact === 1 ? `${data.days_since_contact} day ago` : `${data.days_since_contact} days ago`}`} </span></div>
                <div><button className=" rounded-full px-2 bg-[#CBFADB] text-black">{data.tags[0]}</button></div>
                <div><button className=" rounded-full px-2 bg-[#EFAD44] text-white">{data.status}</button></div>
                
            </div>
        </div>
    );
};

export default UserCard;