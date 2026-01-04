import { X } from 'lucide-react';

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-full md:w-1/2 bg-primary-dark shadow-lg z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Close button for mobile */}
          <div className="flex items-center justify-between p-4 border-b">
            {/* <h2 className="text-xl font-semibold text-dark">Menu</h2> */}
            <img src="src/assets/logo-white.svg" alt="keySpace" width={120} />
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-white hover:bg-gray-100 transition-colors"
            >
              <X size={24} className="text-white" />
            </button>
          </div>

          {/* Sidebar content */}
          <nav className="flex flex-col justify-between flex-1 p-4">
            <ul className="space-y-2 flex flex-col gap-5">
              <li>
                <a
                  href="#"
                  className="block px-4 py-3 rounded-lg text-white hover:bg-primary hover:text-white transition-colors"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-3 rounded-lg text-white hover:bg-primary hover:text-white transition-colors"
                >
                  Solutions
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-3 rounded-lg text-white hover:bg-primary hover:text-white transition-colors"
                >
                  Resources
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-3 rounded-lg text-white hover:bg-primary hover:text-white transition-colors"
                >
                  Pricing
                </a>
              </li>
            </ul>

            <ul className="space-y-2">
                <li>
                    <button className='secondary-btn w-full'>login</button>
                </li>
            </ul>
          </nav>
          
        </div>
      </aside>
    </>
  );
}

export default Sidebar;