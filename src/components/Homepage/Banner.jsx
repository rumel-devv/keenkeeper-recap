import React from 'react';
import GlowingCard from '../nurui/glowing-card';

const Banner = () => {
    return (
        <div className='border-b border-[#5d55553d] py-10 space-y-8'>

            <div className='text-center space-y-3'>
                <h2 className='text-4xl text-white font-bold'>
                    Friends to keep close in your life
                </h2>
                <p>
                    Your personal shelf of meaningful connections.
                </p>
                <button className='btn bg-green-600 text-white'>
                    + Add a Friend
                </button>
            </div>

            <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>

                <GlowingCard>
                    <div className='text-center bg-[#f1ebeb74] py-8 rounded-lg'>
                        <h3 className='text-3xl font-semibold'>10</h3>
                        <p>Total friends</p>
                    </div>
                </GlowingCard>

                <GlowingCard>
                    <div className='text-center bg-[#f1ebeb74] py-8 rounded-lg'>
                        <h3 className='text-3xl font-semibold'>3</h3>
                        <p>On track</p>
                    </div>
                </GlowingCard>

                <GlowingCard>
                    <div className='text-center bg-[#f1ebeb74] py-8 rounded-lg'>
                        <h3 className='text-3xl font-semibold'>6</h3>
                        <p>Need Attention</p>
                    </div>
                </GlowingCard>

                <GlowingCard>
                    <div className='text-center bg-[#f1ebeb74] py-8 rounded-lg'>
                        <h3 className='text-3xl font-semibold'>12</h3>
                        <p>Interactions This Month</p>
                    </div>
                </GlowingCard>

            </div>
        </div>
    );
};

export default Banner;