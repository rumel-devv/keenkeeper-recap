'use client'
import { useEffect, useState } from 'react';

const useApi = () => {
  const [loading, setLoading] = useState(true);
  const [friends, setFriends] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/data.json');
      const data = await res.json();

      setTimeout(() => {
        setFriends(data);
        setLoading(false);
      }, 1000);
    };

    fetchData();
  }, []);

  return {friends, loading};
};

export default useApi;