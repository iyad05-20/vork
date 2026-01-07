// Firebase Mock - Replace with real Firebase later
const mockFirebase = {
  auth: {
    onAuthStateChanged: (callback) => {
      const user = localStorage.getItem('vorkUser');
      setTimeout(() => callback(user ? JSON.parse(user) : null), 100);
      return () => {};
    },
    signInWithEmailAndPassword: async (email, password) => {
      const user = { uid: 'uid-' + Date.now(), email, displayName: 'Karim' };
      localStorage.setItem('vorkUser', JSON.stringify(user));
      return { user };
    },
    createUserWithEmailAndPassword: async (email, password) => {
      const user = { uid: 'uid-' + Date.now(), email, displayName: 'Karim' };
      localStorage.setItem('vorkUser', JSON.stringify(user));
      return { user };
    },
    signOut: async () => {
      localStorage.removeItem('vorkUser');
      window.location.reload();
    }
  }
};

export default mockFirebase;