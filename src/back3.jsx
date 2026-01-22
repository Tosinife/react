
import React, { useState } from 'react';

function ProductCarousel() {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Sample product data - you can replace with your actual products
    const products = [
        {
            id: 1,
            name: 'Helden Dress',
            price: '₦ 470,000',
            image: './images/dress1.jpg'
        },
        {
            id: 2,
            name: 'Walton Cashmere V-neck',
            price: '₦ 422,700',
            image: './images/sweater1.jpg'
        },
        {
            id: 3,
            name: 'Silk Midi Dress',
            price: '₦ 385,000',
            image: './images/dress2.jpg'
        },
        {
            id: 4,
            name: 'Knit Cardigan',
            price: '₦ 295,000',
            image: './images/cardigan1.jpg'
        },
        {
            id: 5,
            name: 'Linen Pants',
            price: '₦ 320,000',
            image: './images/pants1.jpg'
        },
        {
            id: 6,
            name: 'Blazer Jacket',
            price: '₦ 550,000',
            image: './images/blazer1.jpg'
        },
        {
            id: 7,
            name: 'Summer Top',
            price: '₦ 180,000',
            image: './images/top1.jpg'
        },
        {
            id: 8,
            name: 'Evening Gown',
            price: '₦ 620,000',
            image: './images/gown1.jpg'
        },
        {
            id: 9,
            name: 'Casual Shirt',
            price: '₦ 210,000',
            image: './images/shirt1.jpg'
        }
    ];

    // Calculate how many slides we need (2 products per slide)
    const productsPerSlide = 2;
    const totalSlides = Math.ceil(products.length / productsPerSlide);

    // Get products for current slide
    const getCurrentProducts = () => {
        const start = currentSlide * productsPerSlide;
        const end = start + productsPerSlide;
        return products.slice(start, end);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    };

    return (
        <div className='max-w-7xl mx-auto px-4 py-12'>
            <h2 className='text-3xl font-bold text-center mb-8'>Featured Products</h2>
            
            {/* Carousel Container */}
            <div className='relative'>
                {/* Products Grid */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-8'>
                    {getCurrentProducts().map((product) => (
                        <div key={product.id} className='group cursor-pointer'>
                            <div className='relative overflow-hidden bg-gray-100 mb-4 aspect-[3/4]'>
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/400x533/f5f5f5/666666?text=' + product.name;
                                    }}
                                />
                                <button className='absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity'>
                                    <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' />
                                    </svg>
                                </button>
                            </div>
                            <div className='flex justify-between items-center'>
                                <div>
                                    <h3 className='font-medium text-sm mb-1'>{product.name}</h3>
                                    <p className='text-sm text-gray-600'>{product.price}</p>
                                </div>
                                <button className='w-6 h-6 flex items-center justify-center'>
                                    <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Navigation Arrows */}
                <button
                    onClick={prevSlide}
                    className='absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors'
                    aria-label='Previous slide'
                >
                    <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 19l-7-7 7-7' />
                    </svg>
                </button>
                
                <button
                    onClick={nextSlide}
                    className='absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors'
                    aria-label='Next slide'
                >
                    <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5l7 7-7 7' />
                    </svg>
                </button>
            </div>

            {/* Pagination Dots */}
            <div className='flex justify-center items-center gap-2 mt-8'>
                {[...Array(totalSlides)].map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`transition-all duration-300 rounded-full ${
                            currentSlide === index
                                ? 'w-8 h-2 bg-black'
                                : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Slide Counter (Optional) */}
            <div className='text-center mt-4 text-sm text-gray-600'>
                {currentSlide + 1} / {totalSlides}
            </div>
        </div>
    );
}

useEffect(() => {
    const interval = setInterval(nextSlide, 3000); // Auto-advance every 3 seconds
    return () => clearInterval(interval);
}, [currentSlide]);

export default ProductCarousel;