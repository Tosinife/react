import React, { useState } from 'react';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile Header (visible below lg breakpoint) */}
      <div className='lg:hidden relative flex items-center justify-between px-3 py-3 bg-white border-b border-gray-200'>
        <div className='flex items-center gap-5 flex-1'>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`group flex flex-col w-5 h-4 justify-between cursor-pointer ${mobileMenuOpen ? 'open' : ''}`}
          >
            <span className="block bg-black h-0.5 w-full rounded-sm transform transition-all duration-300 ease-in-out origin-center group-[.open]:rotate-45 group-[.open]:translate-y-1.5"></span>
            <span className="block bg-black h-0.5 w-full rounded-sm transition-all duration-300 ease-in-out group-[.open]:opacity-0"></span>
            <span className="block bg-black h-0.5 w-full rounded-sm transform transition-all duration-300 ease-in-out origin-center group-[.open]:-rotate-45 group-[.open]:-translate-y-1.5"></span>
          </button>
          <button className='hover:opacity-70 transition-opacity'>
            <i className="far fa-user text-lg"></i>
          </button>
        </div>

        <button className='absolute left-1/2 transform -translate-x-1/2 text-lg font-semibold tracking-widest uppercase'>
          Reformation
        </button>

        <div className='flex items-center gap-5 flex-1 justify-end'>
          <button className='hover:opacity-70 transition-opacity'>
            <i className="fas fa-magnifying-glass text-lg"></i>
          </button>
          <button className='hover:opacity-70 transition-opacity'>
            <i className="fas fa-shopping-bag text-lg"></i>
          </button>
        </div>
      </div>

      {/* Desktop Header (visible on lg and above) */}
      <div className='hidden lg:block bg-white border-b border-gray-200'>
        {/* Top Row - Logo and Icons */}
        <div className='flex items-center justify-between px-6 py-4'>
          {/* Logo - Left aligned */}
          <a href='#' className='text-2xl font-semibold tracking-widest uppercase hover:opacity-70 transition-opacity'>
            Reformation
          </a>

          {/* Right Icons */}
          <div className='flex items-center gap-6'>
            <a href='#' className='text-sm hover:opacity-70 transition-opacity'>
              Sustainability
            </a>
            <a href='#' className='text-sm hover:opacity-70 transition-opacity'>
              Our stores
            </a>
            <a href='#' className='text-sm hover:opacity-70 transition-opacity'>
              Sign in
            </a>
            <button className='hover:opacity-70 transition-opacity'>
              <i className="far fa-heart text-xl"></i>
            </button>
            <button className='hover:opacity-70 transition-opacity'>
              <i className="fas fa-shopping-bag text-xl"></i>
            </button>
          </div>
        </div>

        {/* Bottom Row - Navigation */}
        <nav className='flex items-center justify-between px-6 py-3 border-t border-gray-200'>
          <ul className='flex items-center gap-8'>
            <li><a href='#' className='text-sm hover:opacity-70 transition-opacity'>New</a></li>
            <li><a href='#' className='text-sm hover:opacity-70 transition-opacity'>Clothing</a></li>
            <li><a href='#' className='text-sm hover:opacity-70 transition-opacity'>Dresses</a></li>
            <li><a href='#' className='text-sm hover:opacity-70 transition-opacity'>Tops</a></li>
            <li><a href='#' className='text-sm hover:opacity-70 transition-opacity'>Jeans</a></li>
            <li><a href='#' className='text-sm hover:opacity-70 transition-opacity'>Sweaters</a></li>
            <li><a href='#' className='text-sm hover:opacity-70 transition-opacity'>Weddings</a></li>
            <li><a href='#' className='text-sm hover:opacity-70 transition-opacity'>Shoes</a></li>
            <li><a href='#' className='text-sm hover:opacity-70 transition-opacity'>Accessories</a></li>
            <li><a href='#' className='text-sm hover:opacity-70 transition-opacity'>Holiday</a></li>
            <li><a href='#' className='text-sm hover:opacity-70 transition-opacity'>Curated</a></li>
          </ul>

          {/* Search Bar */}
          <div className='relative'>
            <input 
              type='text' 
              placeholder='Search' 
              className='border border-gray-300 rounded-full px-4 py-1.5 pr-10 text-sm focus:outline-none focus:border-gray-400 w-48'
            />
            <button className='absolute right-3 top-1/2 transform -translate-y-1/2'>
              <i className="fas fa-magnifying-glass text-sm text-gray-500"></i>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className='lg:hidden fixed inset-0 bg-white z-50 p-5 overflow-y-auto'>
          <div className='flex justify-end mb-8'>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className='hover:opacity-70 transition-opacity'
            >
              <i className="fas fa-times text-2xl"></i>
            </button>
          </div>
          <ul className='space-y-0'>
            {['New', 'Clothing', 'Dresses', 'Tops', 'Jeans', 'Sweaters', 'Weddings', 'Shoes', 'Accessories', 'Holiday', 'Curated'].map((item) => (
              <li key={item} className='border-b border-gray-200'>
                <a href='#' className='block py-4 text-base tracking-wide hover:opacity-70'>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export default Header;