import { useState } from 'react'
import Header from './components/header'
import Sidebar from './components/Sidebar'
import { ArrowRightIcon, CircleCheckBig } from 'lucide-react'
import './App.css'
import CarouselExample from './components/CarouselExample'
import { Quote } from 'lucide-react';
import Carousel from './components/Carousel'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  const closeSidebar = () => {
    setIsSidebarOpen(false)
  }

  const slides = [
    { id: 1, title: 'Slide 1', name: 'Bruce Wayn, NYC', img: 'src/assets/user-1.jpg' },
    { id: 2, title: 'Slide 2', name: 'Clark Kent, Metropolis', img: 'src/assets/user-2.jpg' },
    { id: 3, title: 'Slide 3', name: 'Barry Allenn, Central City', img: 'src/assets/user-3.jpg' },
    { id: 4, title: 'Slide 4', name: 'Hal Jordan, Coast City', img: 'src/assets/user-4.jpg' },
    { id: 5, title: 'Slide 5', name: 'Oliver Queen, Star City', img: 'src/assets/user-5.jpg' },
  ];

  return (
    <>
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      
      <div className="flex flex-col">
        <header className='px-4 sm:px-4 md:px-8 bg-primary-dark'>
          <Header onMenuClick={toggleSidebar} />
        </header>
        
        {/* Hero Section */}
        <section className='flex-1 py-8 px-4 sm:px-4 md:px-8 bg-primary-dark bg-[url(src/assets/bg-wave.svg)] bg-cover bg-center bg-fixed'>
          <div className='container mx-auto py-8 flex flex-col md:flex-row justify-between items-center gap-8 h-full'>
                <div className='flex flex-col justify-center items-center md:items-start gap-8 w-full md:w-1/2 h-full'>
                  <h1 className='text-4xl md:text-4xl lg:text-5xl text-white font-extrabold text-center md:text-left w-4/5 md:w-full'>Get More Done with KeySpace</h1>
                  <p className='text-white text-center md:text-left w-11/12 md:w-full'>Project management software that enables your teams to collaborate, plan, analyze and manage everyday tasks</p>
                  <button className='primary-btn w-fit'> Try KeySpace free <ArrowRightIcon/></button>
                </div>

                <div className='w-full md:w-1/2 '>
                  <img src="src/assets/dashboard.svg" alt="Dashboard" className='w-[30rem] md:w-full mx-auto' />
                </div>
            </div>
        </section>

        {/* Project Management */}
        <section className='flex-1 py-8 px-4 sm:px-4 md:px-8 bg-white bg-[url(src/assets/bg-net.svg)] bg-left bg-no-repeat project'>
          <div className='container mx-auto py-8 flex flex-col md:flex-row justify-between items-center gap-8 h-full'>
                <div className='flex flex-col justify-center items-center md:items-start gap-8 w-full md:w-1/2 h-full bg-[url(src/assets/yellow-draw.svg)] bg-no-repeat draw'>
                  <h1 className='text-4xl md:text-4xl lg:text-5xl text-dark font-extrabold text-center md:text-left w-4/5 md:w-full'>Project <br /> Management</h1>
                  <p className='text-dark text-center md:text-left w-11/12 md:w-full'>Images, videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app. Take photos with the mobile app and save them to a note.</p>
                  <button className='primary-btn w-fit'> Get Started <ArrowRightIcon/></button>
                </div>

                <div className='w-full md:w-1/2 '>
                  <img src="src/assets/project-management.svg" alt="Dashboard" className='w-[30rem] md:w-full mx-auto' />
                </div>
            </div>
        </section>


        {/* Work Together */}
        <section className='flex-1 py-8 px-4 sm:px-4 md:px-8 bg-left bg-no-repeat work'>
          <div className='container mx-auto py-8 flex flex-col md:flex-row-reverse justify-between items-center gap-8 md:gap-20 h-full'>
                <div className='flex flex-col justify-center items-center md:items-start gap-8 w-full md:w-1/2 h-full bg-[url(src/assets/yellow-draw.svg)] bg-no-repeat draw'>
                  <h1 className='text-4xl md:text-4xl lg:text-5xl text-dark font-extrabold text-center md:text-left w-4/5 md:w-full'>Work Together</h1>
                  <p className='text-dark text-center md:text-left w-11/12 md:w-full'>With whitepace, share your notes with your colleagues and collaborate on them. You can also publish a note to the internet and share the URL with others.</p>
                  <button className='primary-btn w-fit'> Try it now <ArrowRightIcon/></button>
                </div>

                <div className='w-full md:w-1/2 '>
                  <img src="src/assets/work-together.svg" alt="Dashboard" className='w-[30rem] md:w-full mx-auto' />
                </div>
            </div>
        </section>


        {/* Extension */}
        <section className='flex-1 py-8 px-4 sm:px-4 md:px-8 bg-primary-dark extension'>
          <div className='container mx-auto py-8 flex flex-col md:flex-row justify-between items-center gap-8 h-full'>
                <div className='flex flex-col justify-center items-center md:items-start gap-8 w-full md:w-1/2 h-full bg-[url(src/assets/yellow-draw.svg)] bg-no-repeat draw'>
                  <h1 className='text-4xl md:text-4xl lg:text-5xl text-white font-extrabold text-center md:text-left w-4/5 md:w-full'>Use as Extension</h1>
                  <p className='text-white text-center md:text-left w-11/12 md:w-full'>Use the web clipper extension, available on Chrome and Firefox, to save web pages or take screenshots as notes.</p>
                  <button className='primary-btn w-fit'> Let's Go <ArrowRightIcon/></button>
                </div>

                <div className='w-full md:w-1/2 '>
                  <img src="src/assets/extension.svg" alt="Dashboard" className='w-[40rem] md:w-full mx-auto' />
                </div>
            </div>
        </section>

        {/* Customise */}
        <section className='flex-1 py-8 px-4 sm:px-4 md:px-8 bg-left bg-no-repeat custom'>
          <div className='container mx-auto py-8 flex flex-col md:flex-row-reverse justify-between items-center gap-8 md:gap-20 h-full'>
                <div className='flex flex-col justify-center items-center md:items-start gap-8 w-full md:w-1/2 h-full bg-[url(src/assets/yellow-draw.svg)] bg-no-repeat draw'>
                  <h1 className='text-4xl md:text-4xl lg:text-5xl text-dark font-extrabold text-center md:text-left w-4/5 md:w-full'>Customise it to <br /> your needs</h1>
                  <p className='text-dark text-center md:text-left w-11/12 md:w-full'>Customise the app with plugins, custom themes and multiple text editors (Rich Text or Markdown). Or create your own scripts and plugins using the Extension API.</p>
                  <button className='primary-btn w-fit'> Let's Go <ArrowRightIcon/></button>
                </div>

                <div className='w-full md:w-1/2 '>
                  <img src="src/assets/customise.svg" alt="Dashboard" className='w-[40rem] md:w-full mx-auto' />
                </div>
          </div>
        </section>

        {/* Pricing */}
        <section className='flex-1 py-8 px-4 sm:px-4 md:px-8 bg-left bg-no-repeat pricing'>
              <div className='flex flex-col justify-center items-center gap-8 w-full h-full bg-[url(src/assets/yellow-draw.svg)] bg-no-repeat draw'>
                <h1 className='text-4xl md:text-4xl lg:text-5xl text-dark font-extrabold text-center w-4/5 md:w-full'>Choose Your Plan</h1>
                <p className='text-dark text-center w-full md:w-3/5'>Whether you want to get organized, keep your personal life on track, or boost workplace productivity, Evernote has the right plan for you.</p>
              </div>


              <div className="w-full overflow-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 w-fit md:w-max lg:w-11/12 justify-center items-center gap-8 mt-10 mx-auto">

                    <div className="border border-secondary rounded-md p-8 flex flex-col gap-4">
                      <h6 className='font-bold text-xl'>Free</h6>
                      <p className='font-bold text-2xl'>$0</p>
                      <p className='font-medium'>Capture ideas and find them quickly</p>

                      <ul className='grid grid-cols-12 gap-x-1 gap-y-6 items-center'>
                          <CircleCheckBig size={14} className='col-span-1'/>
                          <p className='text-sm col-span-11'>Sync unlimited devices</p>

                          <CircleCheckBig size={14} className='col-span-1'/>
                          <p className='text-sm col-span-11'>10 GB monthly uploads</p>

                          <CircleCheckBig size={14} className='col-span-1'/>
                          <p className='text-sm col-span-11'>200 MB max. note size</p>

                          <CircleCheckBig size={14} className='col-span-1' />
                          <p className='text-sm col-span-11'>Customize Home dashboard and access extra widgets</p>

                          <CircleCheckBig size={14} className='col-span-1'/>
                          <p className='text-sm col-span-11'>Connect primary Google Calendar account</p>
                      </ul>

                      <button className='secondary-outline-btn mt-6'>Get Started</button>
                    </div>

                    <div className="bg-primary-dark rounded-md px-8 py-14 text-white flex flex-col gap-4">

                      <h6 className='font-bold text-xl'>Personal</h6>
                      <p className='font-bold text-2xl text-secondary'>$11.99</p>
                      <p className='font-medium'>Keep home and family on track</p>

                      <ul className='grid grid-cols-12 gap-x-1 gap-y-6 items-center'>
                          <CircleCheckBig size={14} className='col-span-1 text-secondary'/>
                          <p className='text-sm col-span-11'>Sync unlimited devices</p>

                          <CircleCheckBig size={14} className='col-span-1 text-secondary'/>
                          <p className='text-sm col-span-11'>10 GB monthly uploads</p>

                          <CircleCheckBig size={14} className='col-span-1 text-secondary'/>
                          <p className='text-sm col-span-11'>200 MB max. note size</p>

                          <CircleCheckBig size={14} className='col-span-1 text-secondary' />
                          <p className='text-sm col-span-11'>Customize Home dashboard and access extra widgets</p>

                          <CircleCheckBig size={14} className='col-span-1 text-secondary'/>
                          <p className='text-sm col-span-11'>Connect primary Google Calendar account</p>
                      </ul>

                      <button className='primary-btn mt-6'>Get Started</button>

                    </div>

                    <div className="border border-secondary rounded-md p-8 flex flex-col gap-4">
                      <h6 className='font-bold text-xl'>Organization</h6>
                      <p className='font-bold text-2xl'>$49.99</p>
                      <p className='font-medium'>Capture ideas and find them quickly</p>

                      <ul className='grid grid-cols-12 gap-x-1 gap-y-6 items-center'>
                          <CircleCheckBig size={14} className='col-span-1'/>
                          <p className='text-sm col-span-11'>Sync unlimited devices</p>

                          <CircleCheckBig size={14} className='col-span-1'/>
                          <p className='text-sm col-span-11'>10 GB monthly uploads</p>

                          <CircleCheckBig size={14} className='col-span-1'/>
                          <p className='text-sm col-span-11'>200 MB max. note size</p>

                          <CircleCheckBig size={14} className='col-span-1' />
                          <p className='text-sm col-span-11'>Customize Home dashboard and access extra widgets</p>

                          <CircleCheckBig size={14} className='col-span-1'/>
                          <p className='text-sm col-span-11'>Connect primary Google Calendar account</p>
                      </ul>

                      <button className='secondary-outline-btn mt-6'>Get Started</button>
                    </div>
                
                 </div>
              </div>
        </section>

        {/* Every Where */}
        <section className='flex-1 py-8 px-4 sm:px-4 md:px-8 bg-primary-dark bg-[url(src/assets/bg-net.svg)] bg-left bg-no-repeat project'>
          <div className='container mx-auto py-8 flex flex-col md:flex-row justify-between items-center gap-8 h-full'>
                
                <div className='flex flex-col justify-center items-center gap-8 w-full h-full '>
                  <h1 className='text-4xl md:text-4xl lg:text-5xl text-dark font-extrabold text-center w-4/5 md:w-full text-white'>Your work, everywhere you are</h1>
                  <p className='text-dark text-center text-white w-11/12 md:w-full'>Access your notes from your computer, phone or tablet by synchronising with various services, including whitepace, Dropbox and OneDrive. The app is available on Windows, macOS, Linux, Android and iOS. A terminal app is also available!</p>
                  <button className='primary-btn w-fit mt-4'> Try Today <ArrowRightIcon/></button>
                </div>

            </div>
        </section>

        {/* Your Data */}
        <section className='flex-1 py-8 px-4 sm:px-4 md:px-8 bg-white data'>
          <div className='container mx-auto py-8 flex flex-col md:flex-row justify-between items-center gap-8 h-full'>
                <div className='flex flex-col justify-center items-center md:items-start gap-8 w-full md:w-1/2 h-full bg-[url(src/assets/yellow-draw.svg)] bg-no-repeat draw'>
                  <h1 className='text-4xl md:text-4xl lg:text-5xl text-dark font-extrabold text-center md:text-left w-4/5 md:w-full'>100% your data</h1>
                  <p className='text-dark text-center md:text-left w-11/12 md:w-full'>The app is open source and your notes are saved to an open format, so you'll always have access to them. Uses End-To-End Encryption (E2EE) to secure your notes and ensure no-one but yourself can access them.</p>
                  <button className='primary-btn w-fit'> Read more <ArrowRightIcon/></button>
                </div>

                <div className='w-full md:w-1/2 '>
                  <img src="src/assets/save-data.svg" alt="Dashboard" className='w-[30rem] md:w-full mx-auto' />
                </div>
            </div>
        </section>

        {/* Sponsors */}
        <section className='flex-1 py-8 px-4 sm:px-4 md:px-8 bg-left bg-no-repeat pricing'>
              <div className='flex flex-col justify-center items-center gap-8 w-full h-full bg-[url(src/assets/yellow-draw.svg)] bg-no-repeat draw'>
                <h1 className='text-4xl md:text-4xl lg:text-5xl text-dark font-extrabold text-center w-4/5 md:w-full'>Our sponsors</h1>
              </div>


              <div className="flex flex-col md:flex-row justify-around items-center mt-12 gap-12">
                <img src="src/assets/apple.svg" alt="Apple" width={40} />
                <img src="src/assets/microsoft.svg" alt="Apple" width={150} />
                <img src="src/assets/slack.svg" alt="Apple" width={150} />
                <img src="src/assets/google.svg" alt="Apple" width={150} />
              </div>
        </section>

        {/* Fav Apps */}
        <section className='flex-1 py-8 px-4 sm:px-4 md:px-8 bg-primary-dark bg-[url(src/assets/bg-wave.svg)] bg-cover bg-center bg-fixed'>
          <div className='container mx-auto py-8 flex flex-col md:flex-row justify-between items-center gap-12 h-full'>
                <div className='w-full lg:w-1/2'>
                  <img src="src/assets/fav-apps.svg" alt="Dashboard" className='w-[20rem] md:w-full mx-auto' />
                </div>
                
                <div className='flex flex-col justify-center items-center md:items-start gap-8 h-full'>
                  <h1 className='text-4xl md:text-4xl lg:text-5xl text-white font-extrabold text-center md:text-left w-4/5 md:w-full'>Work with Your Favorite Apps Using whitepace</h1>
                  <p className='text-white text-center md:text-left w-11/12 md:w-full'>Whitepace teams up with your favorite software. Integrate with over 1000+ apps with Zapier to have all the tools you need for your project success.</p>
                  <button className='primary-btn w-fit'> Read more <ArrowRightIcon/></button>
                </div>

                
            </div>
        </section>

        <section className='flex-1 py-8 px-4 mb-12 sm:px-4 md:px-8 bg-white data'>
            <div className='flex flex-col justify-center items-center gap-8 w-full h-full bg-[url(src/assets/yellow-draw.svg)] bg-no-repeat draw pb-6'>
              <h1 className='text-4xl md:text-4xl lg:text-5xl text-dark font-extrabold text-center w-4/5 md:w-full'>What Our Clients Says</h1>
            </div>

            <div className="hidden lg:block">
              <Carousel
                autoPlay={true}
                interval={2000}
                visibleSlides={3}
                showControls={false}
                showIndicators={true}
                infiniteLoop={true}
                indicatorPosition="-bottom-8"
                indicatorColor="#4F9CF9"
              >
                {slides.map((slide) => (
                    <div className='shadow p-8 rounded-md  bg-primary hover:bg-white text-white hover:text-primary-dark border-white hover:border-primary-dark transition-all duration-100 h-[400px]'>
                            <p>
                                <Quote className='rotate-180' size={50} />
                            </p>

                            <p className='mt-8'>KeySpace is designed as a collaboration tool for businesses that is a full project management solution.</p>

                            <div className='border-t-[2px] mt-8 flex gap-8 justify-between items-center pt-8'>
                                <img src={slide.img} alt="User" className='rounded-full h-20 w-20' />
                                <div>
                                    <h2 className='text-xl font-bold'>{slide.name}</h2>
                                    <p className='text-sm mt-4'>Head of Talent Acquisition, USA</p>
                                </div>
                            </div>
                    </div>
                ))}
              </Carousel>
            </div>

            <div className="hidden md:block lg:hidden">
              <Carousel
                autoPlay={true}
                interval={2000}
                visibleSlides={2}
                showControls={false}
                showIndicators={true}
                infiniteLoop={true}
                indicatorPosition="-bottom-8"
                indicatorColor="#4F9CF9"
              >
                {slides.map((slide) => (
                    <div className='shadow p-8 rounded-md  bg-primary hover:bg-white text-white hover:text-primary-dark border-white hover:border-primary-dark transition-all duration-100 h-[400px]'>
                            <p>
                                <Quote className='rotate-180' size={50} />
                            </p>

                            <p className='mt-8'>KeySpace is designed as a collaboration tool for businesses that is a full project management solution.</p>

                            <div className='border-t-[2px] mt-8 flex gap-8 justify-between items-center pt-8'>
                                <img src={slide.img} alt="User" className='rounded-full h-20 w-20' />
                                <div>
                                    <h2 className='text-xl font-bold'>{slide.name}</h2>
                                    <p className='text-sm mt-4'>Head of Talent Acquisition, USA</p>
                                </div>
                            </div>
                    </div>
                ))}
              </Carousel>
            </div>

            <div className="md:hidden">
              <Carousel
                autoPlay={false}
                visibleSlides={1}
                showControls={true}
                showIndicators={true}
                infiniteLoop={true}
                indicatorPosition="-bottom-4"
                indicatorColor="#4F9CF9"
              >
                {slides.map((slide) => (

                <div className='shadow p-8 rounded-md w-[400px] bg-primary hover:bg-white text-white hover:text-primary-dark border-white hover:border-primary-dark transition-all duration-100 h-[400px]'>
                        <p>
                            <Quote className='rotate-180' size={50} />
                        </p>

                        <p className='mt-8'>KeySpace is designed as a collaboration tool for businesses that is a full project management solution.</p>

                        <div className='border-t-[2px] mt-8 flex gap-8 justify-between items-center pt-8'>
                            <img src={slide.img} alt="User"  className='rounded-full h-20 w-20' />
                            <div>
                                <h2 className='text-2xl font-bold'>{slide.name}</h2>
                                <p className='text-sm mt-4'>Head of Talent Acquisition, USA</p>
                            </div>
                        </div>
                </div>
                ))}
              </Carousel>
            </div>
        </section>

        {/* Every Where */}
        <section className='flex-1 py-8 px-4 sm:px-4 md:px-8 bg-primary-dark project'>
          <div className='container mx-auto py-8 flex flex-col md:flex-row justify-between items-center gap-8 h-full'>
                
                <div className='flex flex-col justify-center items-center gap-8 w-full h-full '>
                  <h1 className='text-4xl md:text-4xl lg:text-5xl text-dark font-extrabold text-center w-4/5 md:w-full text-white'>Try KeySpace today</h1>
                  <p className='text-dark text-center text-white w-11/12 md:w-full'>Get started for free. <br/> Add your whole team as your needs grow.</p>
                  <button className='primary-btn w-fit mt-4'> Try KeySpace Free <ArrowRightIcon/></button>

                  <p className='text-dark text-center text-white w-11/12 md:w-full'>On a big team? Contact sales</p>

                  <div className='flex gap-8 justify-center items-center'>
                    <img src="src/assets/apple-white.svg" alt="Apple" className='w-12 h-12' />
                    <img src="src/assets/windows-white.svg" alt="Apple" className='w-12 h-12' />
                    <img src="src/assets/android.svg" alt="Apple" className='w-12 h-12' />
                  </div>
                </div>

            </div>
        </section>

        {/* Footer */}
        <section className='flex-1 pt-8 px-4 sm:px-4 md:px-8 bg-primary-dark footer'>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-center md:text-left text-white mb-8">

            <div className='flex flex-col gap-6 md:justify-start '>
              <img src="src/assets/logo-white.svg" alt="KeySpace" className='md:w-3/4 w-1/2 mx-auto md:mx-0' />
              <p className='w-4/5 mx-auto md:mx-0'>whitepace was created for the new ways we live and work. We make a better workspace around the world</p>
            </div>

            <div className='flex flex-col gap-6 md:justify-start mt-4'>
              <h6 className='font-bold text-xl'>Product</h6>

              <ul className='flex flex-col gap-3'>
                <li className='hover:text-secondary cursor-pointer'>
                  <a href="#">overview</a>
                </li>
                <li className='hover:text-secondary cursor-pointer'>
                  <a href="#">Pricing</a>
                </li>
                <li className='hover:text-secondary cursor-pointer'>
                  <a href="#">Customer Stories</a>
                </li>
              </ul>
            </div>

            <div className='flex flex-col gap-6 md:justify-start mt-4'>
              <h6 className='font-bold text-xl'>Resources</h6>

              <ul  className='flex flex-col gap-3'>
                <li className='hover:text-secondary cursor-pointer'>
                  <a href="#">Blog</a>
                </li>
                <li className='hover:text-secondary cursor-pointer'>
                  <a href="#">Guides & Tutorials</a>
                </li>
                <li className='hover:text-secondary cursor-pointer'>
                  <a href="#">Help Center</a>
                </li>
              </ul>
            </div>

            <div className='flex flex-col gap-6 md:justify-start mt-4'>
              <h6 className='font-bold text-xl'>Company</h6>

              <ul  className='flex flex-col gap-3'>
                <li className='hover:text-secondary cursor-pointer'>
                  <a href="#">About us</a>
                </li>
                <li className='hover:text-secondary cursor-pointer'>
                  <a href="#">Careers</a>
                </li>
                <li className='hover:text-secondary cursor-pointer'>
                  <a href="#">Media kit</a>
                </li>
              </ul>
            </div>

            <div className='flex flex-col gap-6 md:justify-start mt-12 md:mt-0 mx-auto'>
              <h3 className='font-bold text-4xl'>Try It Today</h3>
              <p>Get started for free. Add your whole team as your needs grow.</p>
              <button className='primary-btn w-fit mx-auto md:mx-0'>Start today <ArrowRightIcon/></button>
            </div>

          </div>

          <hr className='border-gray-500' />

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 p-4">
            
            <ul className="flex flex-col md:flex-row justify-start gap-12 items-center text-sm">
                <li>
                  <a href="#" className='text-white hover:text-secondary cursor-pointer'>Terms & Privacy</a>
                </li>
                <li>
                  <a href="#" className='text-white hover:text-secondary cursor-pointer'>Security</a>
                </li>
                <li>
                  <a href="#" className='text-white hover:text-secondary cursor-pointer'>Status</a>
                </li>
                <li>
                  <a href="#" className='text-white hover:text-secondary cursor-pointer'>&copy; 2025 | KeySpace LLC.</a>
                </li>
            </ul>

            <div className="flex gap-6 items-center">
              <a href="#">
                <img src="src/assets/facebook.svg" alt="Facebook" />
              </a>
              <a href="#">
                <img src="src/assets/twitter.svg" alt="Facebook" />
              </a>
              <a href="#">
                <img src="src/assets/linkedIn.svg" alt="Facebook" />
              </a>
            </div>
          </div>
        </section>

        {/* <CarouselExample/> */}
        
      </div>
    </>
  )
}

export default App


