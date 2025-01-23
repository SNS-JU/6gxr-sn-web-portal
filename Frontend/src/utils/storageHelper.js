// utils/storageHelper.js
const getNSTs = () => {
    const storedData = localStorage.getItem('nsts');
    return storedData ? JSON.parse(storedData) : { draftNSTs: [], deployedNSTs: [] };
  };
  
  const saveNSTs = (data) => {
    localStorage.setItem('nsts', JSON.stringify(data));
  };
  
  export { getNSTs, saveNSTs };
  