import Image from "next/image";
import React from "react";
import { BiSolidAlarmSnooze } from "react-icons/bi";
import { FaVideo } from "react-icons/fa";
import { LuArchiveRestore } from "react-icons/lu";
import { MdAddIcCall, MdTextsms } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";

const FriendsDetailsCard = ({ expectedFriend }) => {
  return (
    <div className="w-11/12 lg:w-9/12 mx-auto my-10 flex flex-col md:flex-row gap-6">

      {/* LEFT CARD */}
      <div className="w-full md:w-4/12 lg:w-3/12 space-y-4">

        <div className="bg-white shadow-lg rounded-2xl p-6 text-center space-y-3 hover:shadow-xl transition">

          <Image
            className=" rounded-full mx-auto border-4 border-green-200 object-cover"
            width={90}
            height={40}
            src={expectedFriend.picture}
            alt={expectedFriend.name}
          />

          <h2 className="text-xl font-bold text-gray-800">
            {expectedFriend.name}
          </h2>

          {/* STATUS */}
          <span
            className={`inline-block px-3 py-1 text-xs rounded-full capitalize ${
              expectedFriend.status === "recent"
                ? "bg-green-100 text-green-700"
                : expectedFriend.status === "overdue"
                ? "bg-red-100 text-red-600"
                : expectedFriend.status === "due"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-gray-100"
            }`}
          >
            {expectedFriend.status}
          </span>

          {/* TAGS */}
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {expectedFriend.tags?.map((tag, i) => (
              <span
                key={i}
                className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="text-sm text-gray-500">{expectedFriend.bio}</p>
          <p className="text-sm text-gray-400">{expectedFriend.email}</p>
        </div>

        {/* ACTION BUTTONS */}
        <div className="space-y-2">
          <button className="w-full flex items-center justify-center gap-2 bg-white shadow-md py-3 rounded-xl text-green-600 transition">
            <BiSolidAlarmSnooze /> Snooze 2 weeks
          </button>

          <button className="w-full flex items-center justify-center gap-2 bg-white text-green-600 shadow-md py-3 rounded-xl  transition">
            <LuArchiveRestore /> Archive
          </button>

          <button className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 py-3 rounded-xl hover:bg-red-100 transition">
            <RiDeleteBin6Line /> Delete
          </button>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="md:w-7/12 lg:w-8/12 space-y-5">

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div className="bg-white shadow rounded-2xl p-6 text-center">
            <h3 className="text-2xl font-bold text-gray-800">62</h3>
            <p className="text-gray-500">Days Since Contact</p>
          </div>

          <div className="bg-white shadow rounded-2xl p-6 text-center">
            <h3 className="text-2xl font-bold text-gray-800">30</h3>
            <p className="text-gray-500">Goal (Days)</p>
          </div>

          <div className="bg-white shadow rounded-2xl p-6 text-center">
            <h3 className="text-lg font-bold text-gray-800">
              06 JUNE 2026
            </h3>
            <p className="text-gray-500">Next Due</p>
          </div>

        </div>

        {/* GOAL SECTION */}
        <div className="bg-white shadow rounded-2xl p-6 flex justify-between items-center">

          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Relationship Goal
            </h2>
            <p className="text-gray-500">
              Connect every <span className="font-bold">30 days</span>
            </p>
          </div>

          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
            Edit
          </button>

        </div>

        {/* QUICK CHECK-IN */}
        <div className="bg-white shadow rounded-2xl p-6 space-y-4">

          <h2 className="text-lg text-green-700 font-semibold">Quick Check In</h2>

          <div className="grid grid-cols-3 gap-4">

            <div className="bg-green-600 transition p-6 rounded-2xl flex flex-col items-center">
              <MdAddIcCall size={22} />
              <span className="text-sm mt-2">Call</span>
            </div>

            <div className="bg-green-600 transition p-6 rounded-2xl flex flex-col items-center">
              <MdTextsms size={22} />
              <span className="text-sm mt-2">Text</span>
            </div>

            <div className="bg-green-600 transition p-6 rounded-2xl flex flex-col items-center">
              <FaVideo size={22} />
              <span className="text-sm mt-2">Video</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default FriendsDetailsCard;