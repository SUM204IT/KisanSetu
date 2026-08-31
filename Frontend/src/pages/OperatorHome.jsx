import React from "react";

const OperatorHome = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="bg-white border-b">
        <div className="flex items-center justify-between px-6 py-4">

          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Operator Dashboard
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Sehore Main Procurement Centre • PC001
            </p>
          </div>

          <div className="flex items-center gap-4">

            {/* Notification */}
            <button className="relative p-2 rounded-lg hover:bg-gray-100">
              🔔
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Operator */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-semibold">
                A
              </div>

              <div>
                <p className="font-medium text-gray-800">
                  Amit Sharma
                </p>

                <p className="text-xs text-gray-500">
                  Operator
                </p>
              </div>
            </div>

          </div>
        </div>
      </header>


      {/* Main */}
      <main className="p-6">

        {/* Overview */}
        <section>

          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Today's Overview
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <p className="text-sm text-gray-500">
                Total Bookings
              </p>

              <h3 className="text-3xl font-bold text-gray-800 mt-2">
                120
              </h3>
            </div>


            <div className="bg-white rounded-xl p-5 shadow-sm">
              <p className="text-sm text-gray-500">
                Checked In
              </p>

              <h3 className="text-3xl font-bold text-blue-600 mt-2">
                84
              </h3>
            </div>


            <div className="bg-white rounded-xl p-5 shadow-sm">
              <p className="text-sm text-gray-500">
                Waiting
              </p>

              <h3 className="text-3xl font-bold text-orange-500 mt-2">
                18
              </h3>
            </div>


            <div className="bg-white rounded-xl p-5 shadow-sm">
              <p className="text-sm text-gray-500">
                Completed
              </p>

              <h3 className="text-3xl font-bold text-green-600 mt-2">
                63
              </h3>
            </div>

          </div>
        </section>


        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">


          {/* Queue */}
          <section className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">

            <div className="flex items-center justify-between mb-5">

              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Current Queue
                </h2>

                <p className="text-sm text-gray-500">
                  Farmers waiting for procurement
                </p>
              </div>

              <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
                18 Waiting
              </span>

            </div>


            {/* Current Token */}
            <div className="bg-gray-50 rounded-xl p-5 mb-5 flex items-center justify-between">

              <div>
                <p className="text-sm text-gray-500">
                  Currently Processing
                </p>

                <h3 className="text-2xl font-bold text-gray-800 mt-1">
                  Token A022
                </h3>

                <p className="text-sm text-gray-600 mt-1">
                  Suresh Kumar
                </p>
              </div>

              <button className="bg-green-600 text-white px-5 py-3 rounded-lg font-medium hover:bg-green-700">
                Complete
              </button>

            </div>


            {/* Queue Table */}
            <div className="overflow-x-auto">

              <table className="w-full text-sm">

                <thead>
                  <tr className="border-b text-left text-gray-500">
                    <th className="pb-3">Token</th>
                    <th className="pb-3">Farmer</th>
                    <th className="pb-3">Slot</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3">Action</th>
                  </tr>
                </thead>

                <tbody>

                  <tr className="border-b">
                    <td className="py-4 font-semibold">A023</td>
                    <td className="py-4">Ramesh Patel</td>
                    <td className="py-4">10:00 - 11:00</td>

                    <td className="py-4">
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full">
                        Waiting
                      </span>
                    </td>

                    <td className="py-4">
                      <button className="bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700">
                        Call
                      </button>
                    </td>
                  </tr>


                  <tr className="border-b">
                    <td className="py-4 font-semibold">A024</td>
                    <td className="py-4">Mohan Singh</td>
                    <td className="py-4">10:00 - 11:00</td>

                    <td className="py-4">
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full">
                        Waiting
                      </span>
                    </td>

                    <td className="py-4">
                      <button className="bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700">
                        Call
                      </button>
                    </td>
                  </tr>


                  <tr>
                    <td className="py-4 font-semibold">A025</td>
                    <td className="py-4">Rajesh Yadav</td>
                    <td className="py-4">11:00 - 12:00</td>

                    <td className="py-4">
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full">
                        Waiting
                      </span>
                    </td>

                    <td className="py-4">
                      <button className="bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700">
                        Call
                      </button>
                    </td>
                  </tr>

                </tbody>

              </table>

            </div>


            {/* Call Next */}
            <button className="w-full mt-5 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700">
              🔔 Call Next Farmer
            </button>

          </section>


          {/* Today's Slots */}
          <section className="bg-white rounded-xl shadow-sm p-6">

            <div className="flex items-center justify-between mb-5">

              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Today's Slots
                </h2>

                <p className="text-sm text-gray-500">
                  Slot utilization
                </p>
              </div>

              <button className="text-sm text-green-600 font-medium hover:underline">
                + Create
              </button>

            </div>


            {/* Slot */}
            <div className="border rounded-xl p-4 mb-4">

              <div className="flex justify-between">

                <div>
                  <p className="font-semibold text-gray-800">
                    09:00 - 10:00
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    16 / 20 booked
                  </p>
                </div>

                <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full h-fit">
                  Open
                </span>

              </div>

              <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{ width: "80%" }}
                />
              </div>

            </div>


            {/* Slot */}
            <div className="border rounded-xl p-4 mb-4">

              <div className="flex justify-between">

                <div>
                  <p className="font-semibold text-gray-800">
                    10:00 - 11:00
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    20 / 20 booked
                  </p>
                </div>

                <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded-full h-fit">
                  Full
                </span>

              </div>

              <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                <div
                  className="bg-red-500 h-2 rounded-full"
                  style={{ width: "100%" }}
                />
              </div>

            </div>


            {/* Slot */}
            <div className="border rounded-xl p-4">

              <div className="flex justify-between">

                <div>
                  <p className="font-semibold text-gray-800">
                    11:00 - 12:00
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    6 / 20 booked
                  </p>
                </div>

                <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full h-fit">
                  Open
                </span>

              </div>

              <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{ width: "30%" }}
                />
              </div>

            </div>

          </section>

        </div>


        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">


          {/* Check In */}
          <section className="bg-white rounded-xl shadow-sm p-6">

            <h2 className="text-lg font-semibold text-gray-800">
              Farmer Check-in
            </h2>

            <p className="text-sm text-gray-500 mt-1 mb-5">
              Enter booking ID or token number
            </p>

            <div className="flex gap-3">

              <input
                type="text"
                placeholder="e.g. A023"
                className="flex-1 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
              />

              <button className="bg-green-600 text-white px-5 rounded-lg font-medium hover:bg-green-700">
                Check-in
              </button>

            </div>

            <button className="w-full mt-3 border border-gray-300 py-3 rounded-lg font-medium hover:bg-gray-50">
              📷 Scan QR Code
            </button>

          </section>


          {/* Procurement */}
          <section className="bg-white rounded-xl shadow-sm p-6">

            <h2 className="text-lg font-semibold text-gray-800">
              Today's Procurement
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Overall centre performance
            </p>

            <div className="grid grid-cols-3 gap-4 mt-5">

              <div>
                <p className="text-sm text-gray-500">
                  Wheat
                </p>

                <p className="text-xl font-bold text-gray-800 mt-1">
                  8,500 kg
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Rice
                </p>

                <p className="text-xl font-bold text-gray-800 mt-1">
                  4,200 kg
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Total
                </p>

                <p className="text-xl font-bold text-green-600 mt-1">
                  12,700 kg
                </p>
              </div>

            </div>

          </section>

        </div>

      </main>
    </div>
  );
};

export default OperatorHome;