'use client'
import useApi from '@/Hooks/UseApi';
import React from 'react';
import FriendCard from './FriendCard';
import { RingLoader } from 'react-spinners';

const Friends = () => {

    const {friends, loading} = useApi()
    return (
        <div className=' my-10'>
        <h2 className='text-white text-2xl font-bold'>Friends</h2>
       {loading ? <div > <RingLoader className='bg-white rounded-full mx-auto' /> </div> : <div className='grid gap-4   grid-cols-1 md:grid-cols-2 lg:grid-cols-3' >
        {friends.map(friend =>  <FriendCard key={friend.id} friends={friend} ></FriendCard>)}
        </div>}
       
       </div>
    );
};

export default Friends;