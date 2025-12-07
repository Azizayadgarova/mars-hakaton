
import { NavLink } from "react-router-dom";
import img from '../assets/logoPharmacy.png'
export default function NavigationLinks() {

  return (

    <div className="bg-white  fixed mb-7 top-0 left-0 w-full z-50">

      <div className="max-w-[1200px] mx-auto px-5 py-2 flex items-center justify-between">

        <NavLink to="/">
          <img src={img} alt="Dorixona Logo" className="w-[150px] h-20 object-cover" />
          </NavLink>

        <div className="flex items-center gap-6 text-sm font-semibold text-gray-700">

          <div className="flex items-center gap-8">

            <NavLink

              to="/"

              end

              className={({ isActive }) =>
                // Bosh sahifa uchun yangi ranglar
                `transition duration-200 py-1 border-b-2 ${isActive
                  ? 'text-[#008ba7] border-[#008ba7]' // Faol: To'q Teal (#008ba7)
                  : 'hover:text-[#51dadc] text-gray-600 border-transparent hover:border-[#51dadc]' // Hover: Och Cyan (#51dadc)
                }`
              }

            >

              Bosh sahifa

            </NavLink>

            <NavLink

              to="/categories"

              className={({ isActive }) =>
                // Kategoriyalar uchun yangi ranglar
                `transition duration-200 py-1 border-b-2 ${isActive
                  ? 'text-[#008ba7] border-[#008ba7]' // Faol: To'q Teal (#008ba7)
                  : 'hover:text-[#51dadc] text-gray-600 border-transparent hover:border-[#51dadc]' // Hover: Och Cyan (#51dadc)
                }`
              }

            >

              Kategoriyalar

            </NavLink>

            <NavLink
              to="/sales"
              className={({ isActive }) =>
                // Aksiyalar uchun yangi ranglar
                `transition duration-200 py-1 border-b-2 ${isActive
                  ? 'text-[#008ba7] border-[#008ba7]' // Faol: To'q Teal (#008ba7)
                  : 'hover:text-[#51dadc] text-gray-600 border-transparent hover:border-[#51dadc]' // Hover: Och Cyan (#51dadc)
                }`
              }

            >

              Aksiyalar

            </NavLink>

            <NavLink

              to="/blog"

              className={({ isActive }) =>
                // Blog uchun yangi ranglar
                `transition duration-200 py-1 border-b-2 ${isActive
                  ? 'text-[#008ba7] border-[#008ba7]' // Faol: To'q Teal (#008ba7)
                  : 'hover:text-[#51dadc] text-gray-600 border-transparent hover:border-[#51dadc]' // Hover: Och Cyan (#51dadc)
                }`
              }

            >

              Blog

            </NavLink>

          </div>
          <div className="flex items-center space-x-3 ml-6">
            <button className="p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition duration-200 text-gray-600 hover:text-red-500 shadow-none border-none">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
            </button>
            <button className="p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition duration-200 text-gray-600 hover:text-[#008ba7] shadow-none border-none relative">
              {/* Savat ikonkasining hover rangini to'q Teal (#008ba7) qildik */}

              <span className="absolute -top-1 -right-1 w-4 h-4 text-xs bg-red-500 text-white rounded-full flex items-center justify-center">3</span>

              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.72a2 2 0 0 0 2-1.58L23.95 4H5.21" /></svg>

            </button>
            <div className="w-10 h-10 bg-[#008ba7] rounded-full flex items-center justify-center text-white text-base font-bold overflow-hidden cursor-pointer hover:shadow-lg transition duration-200">
              {/* Profil doirasining rangini to'q Teal (#008ba7) qildik */}

              A

            </div>

          </div>

        </div>

      </div>



      {/* Input panel */}

      <div className="max-w-full mx-auto px-12 py-2 bg-gray-50">

        <div className="relative flex justify-center">

          <svg className="absolute left-10 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>

          <input

            type="text"

            placeholder="Dori, vitamin yoki simptomni qidirish..."

            className="w-[95%]  pl-11  py-4 shadow-lg rounded-xl focus:outline-none focus:ring-2 focus:ring-[#008ba7] bg-white text-base"
          // Input focus rangini to'q Teal (#008ba7) qildik

          />

        </div>

      </div>

    </div>

  );

}