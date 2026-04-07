import { useState, useEffect } from 'react';

export const useAddress = (location) => {
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!location?.lat || !location?.lng) return;

    let isMounted = true;
    setLoading(true);

    const fetchAddress = async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${location.lat}&lon=${location.lng}`,
          { headers: { 'Accept-Language': 'en' } }
        );
        const data = await res.json();
        
        if (isMounted && data.address) {
          const exact = data.address.road || data.address.neighbourhood || data.address.suburb;
          const city = data.address.city || data.address.town || data.address.state;
          if (exact && city) {
            setAddress(`${exact}, ${city}`);
          } else if (data.display_name) {
            setAddress(data.display_name.split(',').slice(0, 2).join(', '));
          } else {
            setAddress(`Lat: ${location.lat.toFixed(4)}, Lng: ${location.lng.toFixed(4)}`);
          }
        }
      } catch (error) {
        console.error('Failed to fetch address:', error);
        if (isMounted) setAddress(`Lat: ${location.lat.toFixed(4)}, Lng: ${location.lng.toFixed(4)}`);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchAddress();

    return () => {
      isMounted = false;
    };
  }, [location?.lat, location?.lng]);

  return { address, loading };
};
