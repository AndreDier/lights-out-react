import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';

// Loads the `environments` collection from Firestore (readable by signed-in users only).
export function useEnvironments() {
  const [state, setState] = useState({ environments: null, error: null });

  useEffect(() => {
    let cancelled = false;
    getDocs(collection(db, 'environments'))
      .then((snapshot) => {
        if (cancelled) return;
        const environments = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setState({
          environments,
          error: environments.length === 0 ? 'No environment data found.' : null,
        });
      })
      .catch((error) => {
        console.error(error);
        if (!cancelled) setState({ environments: [], error: 'Error fetching environment.' });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
