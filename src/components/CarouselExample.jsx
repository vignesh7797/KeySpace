import Carousel from './Carousel';
import { Quote } from 'lucide-react';


// Example usage component
function CarouselExample() {
  // Sample slide data
  const slides = [
    { id: 1, title: 'Slide 1', name: 'Bruce Wayn, NYC', img: 'src/assets/user-1.jpg' },
    { id: 2, title: 'Slide 2', name: 'Clark Kent, Metropolis', img: 'src/assets/user-2.jpg' },
    { id: 3, title: 'Slide 3', name: 'Barry Allenn, Central City', img: 'src/assets/user-3.jpg' },
    { id: 4, title: 'Slide 4', name: 'Hal Jordan, Coast City', img: 'src/assets/user-4.jpg' },
    { id: 5, title: 'Slide 5', name: 'Oliver Queen, Star City', img: 'src/assets/user-5.jpg' },
  ];

  return (
    <div className="container mx-auto py-8">
      <h2 className="text-primary-dark text-2xl font-bold mb-6">Carousel Examples</h2>

      {/* Example 1: Single slide with autoplay and custom colors */}
      <div className="mb-12">
        <h3 className="text-primary-dark text-xl mb-4">Custom Colors - Bottom Space</h3>
        <Carousel
          autoPlay={true}
          interval={3000}
          visibleSlides={1}
          showControls={true}
          showIndicators={true}
          infiniteLoop={true}
          indicatorPosition="bottom-8"
          indicatorColor="#FFE492"
          controlColor="#043873"
          controlBgColor="white/90"
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              className={`${slide.color} rounded-lg p-8 h-64 flex flex-col items-center justify-center text-primary-dark mb-12`}
            >
              <h3 className="text-3xl font-bold mb-4">{slide.title}</h3>
              <p className="text-lg">{slide.description}</p>
            </div>
          ))}
        </Carousel>
      </div>

      {/* Example 2: Multiple slides visible (responsive) with custom indicator position */}
      <div className="mb-12">
        <h3 className="text-primary-dark text-xl mb-4">Multiple Slides - Custom Indicator Position</h3>
        <div className="hidden md:block">
          <Carousel
            autoPlay={false}
            visibleSlides={3}
            showControls={true}
            showIndicators={true}
            infiniteLoop={true}
            indicatorPosition="bottom-16"
            indicatorColor="#4F9CF9"
            controlColor="#FFE492"
            controlBgColor="#043873"
          >
            {slides.map((slide) => (
              <div
                key={slide.id}
                className={`${slide.color} rounded-lg p-6 h-48 flex flex-col items-center justify-center text-primary-dark mb-20`}
              >
                <h3 className="text-2xl font-bold mb-2">{slide.title}</h3>
                <p>{slide.description}</p>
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
            indicatorPosition="bottom-12"
            indicatorColor="#4F9CF9"
            controlColor="#FFE492"
            controlBgColor="#043873"
          >
            {slides.map((slide) => (
              <div
                key={slide.id}
                className={`${slide.color} rounded-lg p-6 h-48 flex flex-col items-center justify-center text-primary-dark mb-16`}
              >
                <h3 className="text-2xl font-bold mb-2">{slide.title}</h3>
                <p>{slide.description}</p>
              </div>
            ))}
          </Carousel>
        </div>
      </div>

      {/* Example 3: Image carousel with dark theme */}
      <div className="mb-12">
        <h3 className="text-primary-dark text-xl mb-4">Card Carousel - Dark Controls</h3>
        <Carousel
          autoPlay={true}
          interval={4000}
          visibleSlides={2}
          showControls={true}
          showIndicators={true}
          infiniteLoop={true}
          indicatorPosition="bottom-6"
          indicatorColor="#043873"
        >
          {slides.map((slide) => (
            <div key={slide.id} className="bg-white rounded-lg shadow-xl overflow-hidden mb-10">
              <div className={`${slide.color} h-48 flex items-center justify-center`}>
                <span className="text-primary-dark text-4xl font-bold">{slide.id}</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-dark mb-2">{slide.title}</h3>
                <p className="text-gray-600">{slide.description}</p>
                <button className="mt-4 px-4 py-2 bg-primary text-primary-dark rounded-lg hover:bg-primary-dark transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </Carousel>
      </div>



      <div className="mb-12">
        <h3 className="text-primary-dark text-xl mb-4">Multiple Slides - Custom Indicator Position</h3>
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
                <div className='shadow p-8 rounded-md  bg-primary hover:bg-white text-white hover:text-primary-dark border-white hover:border-primary-dark transition-all duration-100'>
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
                <div className='shadow p-8 rounded-md  bg-primary hover:bg-white text-white hover:text-primary-dark border-white hover:border-primary-dark transition-all duration-100'>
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

            <div className='shadow p-8 rounded-md w-[400px] bg-primary hover:bg-white text-white hover:text-primary-dark border-white hover:border-primary-dark transition-all duration-100'>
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
      </div>

      <div className='shadow p-8 rounded-md w-[400px] bg-primary hover:bg-white text-white hover:text-primary-dark border-white hover:border-primary-dark transition-all duration-100'>
            <p>
                <Quote className='rotate-180' size={50} />
            </p>

            <p className='mt-8'>KeySpace is designed as a collaboration tool for businesses that is a full project management solution.</p>

            <div className='border-t-[2px] mt-8 flex gap-8 justify-between items-center pt-8'>
                <img src="src/assets/user-1.jpg" alt="User" width={80} className='rounded-full' />
                <div>
                    <h2 className='text-2xl font-bold'>Brude Wayn, NYC</h2>
                    <p className='text-sm mt-4'>Head of Talent Acquisition, USA</p>
                </div>
            </div>
      </div>


    </div>
  );
}

export default CarouselExample;
