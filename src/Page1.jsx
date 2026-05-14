// import React from 'react'
// import Button from './components/Button'
// import Data from './mock-data.json'
// import Avatar from './components/Avatar'
// import Modal from './components/Modal'
// import AppBar from './components/App-bar'
// import Drawer from './components/Drawer'
// import Box from './components/Box'

// function Page1() {
//   return (
//     <section>
//         <div>
//             <Button name={Data.page1.name}/>
//             <h2>This is a Button</h2>
//         </div>
//         <div>
//             <h2>Avatars</h2>
//             <Avatar img={Data.page1}/>
//         </div>
//         <div>
//             <h2>1 Modal</h2>
//             <Modal text={Data.page1.modal} />
//         </div>
//         <div>
//             <h2>App-bar</h2>
//             <AppBar text={Data.page1.appbar}/>
//         </div>
//         <div>
//             <h2>Drawer</h2>
//             <Drawer text={Data.page1.drawer}/>
//         </div>
//         <div>
//             <h2>Box</h2>
//             <Box text={Data.page1.box}/>
//         </div>
//     </section>
//   )
// }

// export default Page1

import React from "react";
import Button from "./components/Button";
import Data from "./mock-data.json";
import Avatar from "./components/Avatar";
import Modal from "./components/Modal";
import AppBar from "./components/App-bar";
import Drawer from "./components/Drawer";
import Box from "./components/Box";

function Page1() {
  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Navbar */}
      <header className="bg-blue-600 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* <h1 className="text-2xl font-bold">My Components</h1> */}

          {/* AppBar Component */}
          <AppBar text={Data.page1.appbar} />
        </div>
      </header>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* Sidebar */}
        <aside className="bg-white rounded-2xl shadow-md p-5 md:col-span-1">
          <h2 className="text-xl font-semibold mb-4">Sidebar</h2>

          <div className="mb-6">
            <Drawer text={Data.page1.drawer} />
          </div>

          <div className="flex flex-col items-center">
            <Avatar img={Data.page1} />
            <p className="mt-3 text-gray-600">User Profile</p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="md:col-span-3 space-y-6">

          {/* Button Section */}
          <div className="bg-purple-400 rounded-2xl shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">
              Button Component
            </h2>

            <Button name={Data.page1.name} />
          </div>

          {/* Modal Section */}
          <div className="bg-gray-400 rounded-2xl shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">
              Modal Component
            </h2>

            <Modal text={Data.page1.modal} />
          </div>

          {/* Box Section */}
          <div className="bg-sky-200 rounded-2xl shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">
              Box Component
            </h2>

            <Box text={Data.page1.box} />
          </div>

        </main>
      </div>
    </div>
  );
}

export default Page1;