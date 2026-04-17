import { data } from "@/Data/Data";
import Image from "next/image";
import { MdCall } from "react-icons/md";
import { IoIosText } from "react-icons/io";
import { FaVideo } from "react-icons/fa6";
const page = async ({ params }) => {
    const { id } = await params;
    return (
        <div>
            <div className="md:p-8">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

                    <div className="bg-white rounded-2xl shadow p-6">
                        <div className="flex flex-col items-center text-center">
                            <Image src={data[id-1].picture} alt="profile" width={80} height={80} />
                        
                            <h2 className="text-lg font-semibold">{data[id-1].name}</h2>

                            <div className="flex gap-2 mt-2 flex-wrap justify-center">
                                <span className="bg-red-100 text-red-600 text-xs px-3 py-1 rounded-full">
                                    Overdue
                                </span>
                                <span className="bg-green-100 text-green-600 text-xs px-3 py-1 rounded-full">
                                    FAMILY
                                </span>
                            </div>

                            <p className="text-gray-500 text-sm mt-4 italic">
                                {data[id-1].bio}
                            </p>

                            <p className="text-gray-400 text-sm mt-2">
                                Preferred: {data[id-1].email}
                            </p>
                        </div>

                        <div className="mt-6 space-y-2">
                            <button className="w-full border rounded-lg py-2 hover:bg-gray-50">
                                Snooze 2 Weeks
                            </button>
                            <button className="w-full border rounded-lg py-2 hover:bg-gray-50">
                                Archive
                            </button>
                            <button className="w-full border rounded-lg py-2 text-red-500 hover:bg-red-50">
                                Delete
                            </button>
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-6">

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div className="bg-white p-6 rounded-2xl shadow text-center">
                                <h3 className="text-2xl font-bold">62</h3>
                                <p className="text-gray-500 text-sm">Days Since Contact</p>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow text-center">
                                <h3 className="text-2xl font-bold">{data[id-1].goal}</h3>
                                <p className="text-gray-500 text-sm">Goal </p>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow text-center sm:col-span-2 lg:col-span-1">
                                <h3 className="text-lg font-semibold">{data[id-1].next_due_date}</h3>
                                <p className="text-gray-500 text-sm">{data[id-1].status}</p>
                            </div>
                        </div>

                       
                        <div className="bg-white p-6 rounded-2xl shadow flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                            <div>
                                <h3 className="font-semibold text-gray-700">Relationship Goal</h3>
                                <p className="text-gray-500 mt-1">
                                    Connect every <span className="font-semibold text-black">30 days</span>
                                </p>
                            </div>

                            <button className="border px-4 py-2 rounded-lg text-sm hover:bg-gray-50 w-full sm:w-auto">
                                Edit
                            </button>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow">
                            <h3 className="font-semibold text-gray-700 mb-4">Quick Check-In</h3>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <button className="border rounded-xl py-6 flex flex-col items-center hover:bg-gray-50">
                                    <MdCall />
                                    <span className="mt-2 text-sm">Call</span>
                                </button>

                                <button className="border rounded-xl py-6 flex flex-col items-center hover:bg-gray-50">
                                    <IoIosText />
                                    <span className="mt-2 text-sm">Text</span>
                                </button>

                                <button className="border rounded-xl py-6 flex flex-col items-center hover:bg-gray-50">
                                    <FaVideo />
                                    <span className="mt-2 text-sm">Video</span>
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default page; 