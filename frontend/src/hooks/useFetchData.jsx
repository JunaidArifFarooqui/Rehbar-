import { useEffect, useState } from 'react';
import { token } from '../config';

const useFetchData = (url) => {
    
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await fetch(url, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.message + '🤢');
            }

            setData(result.data);
            setLoading(false);
        } catch (err) {
            setLoading(false)
            setError(err.message)
        } 
    };
    fetchData()

}, [url]);

  return {
    data, loading, error
  };
};

export default useFetchData;
    
// import { useEffect, useState } from 'react';
// import { token } from '../config';

// const useFetchData = (url) => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       setLoading(true);
//       try {
//         const res = await fetch(url, {
//           headers: { Authorization: `Bearer ${token}` }
//         });

//         const result = await res.json();

//         if (!res.ok) {
//           throw new Error(`${result.message} (${res.status})`);
//         }

//         setData(result.data);
//         setLoading(false);
//       } catch (err) {
//         setLoading(false);
//         setError(err.message);
//         console.error('Fetch Error:', err); // Log detailed error to console
//       }
//     };

//     fetchData();
//   }, [url]);

//   return {
//     data,
//     loading,
//     error
//   };
// };

// export default useFetchData;
