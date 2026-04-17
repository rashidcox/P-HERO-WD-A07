import UserCard from "@/components/UserCard";
import { IoIosAdd } from "react-icons/io";

import { data } from "@/Data/Data";

const page = () => {
  return (
    <div>
      <div className="container m-auto">
        <div className="mt-20">
          <h1 className="text-5xl font-bold text-center">
            Friends to keep close in your life
          </h1>
          <p className="text-sm text-center mt-4">
            Your personal shelf of meaningful connections. Browse, tend, and
            nurture the relationships that matter most.
          </p>
          <div className="mt-8 flex justify-center">
              <button className="btn bg-[#244D3F] text-white"><IoIosAdd /> Add a Friend</button>
          </div>
        </div>
        <div className="grid gap-6 max-sm:grid-cols-2 grid-cols-4 my-10">
          <div className="flex flex-col p-8 shadow-sm text-center rounded-sm"><span className="font-bold text-2xl">10</span><span>Total Friends</span></div>
          <div className="flex flex-col p-8 shadow-sm text-center rounded-sm"><span className="font-bold text-2xl">03</span><span>On Track</span></div>
          <div className="flex flex-col p-8 shadow-sm text-center rounded-sm"><span className="font-bold text-2xl">06</span><span>Need Attention</span></div>
          <div className="flex flex-col p-8 shadow-sm text-center rounded-sm"><span className="font-bold text-2xl">12</span><span>Interactions This Month</span></div>
        </div>
        <div className="divider"></div>
        <div>
          <div className="mb-5">
            <h1 className="font-semibold">Your Friends</h1>
          </div>
          <div className="grid gap-6 max-sm:grid-cols-1 grid-cols-4 my-3">
          {
            data.map((item) => (
              <UserCard key={item.id} data={item} />
            ))
          }
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
