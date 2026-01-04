import '../index.css';
import { ArrowRightIcon, Menu } from 'lucide-react';

function Header({ onMenuClick }) {
    return(
        <nav className="container mx-auto flex justify-between items-center h-20">
            <div className="flex justify-between items-center gap-8 w-full lg:w-fit">
                {/* Burger menu for mobile */}
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 rounded-lg hover:bg-primary-dark transition-colors"
                >
                    <Menu size={24} className="text-white" />
                </button>
                
                <button className='px-4'>
                    <img src="src/assets/logo-white.svg" alt="KeySpace" height={34} width={160} />
                </button>
            </div>

            <div className="hidden lg:flex items-center justify-end gap-8">
                <a href="#" className='cursor-pointer text-white font-medium'>Products</a>
                <a href="#" className='cursor-pointer text-white font-medium'>Solutions</a>
                <a href="#" className='cursor-pointer text-white font-medium'>Resources</a>
                <a href="#" className='cursor-pointer text-white font-medium'>Pricing</a>

                <button className='secondary-btn'>Login</button>
                <button className='primary-btn'>
                    Try KeySpace free
                    <ArrowRightIcon/>
                </button>
            </div>
        </nav>
    )
}

export default Header;