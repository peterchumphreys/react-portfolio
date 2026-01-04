import { useState, useEffect } from 'react';

function useScrollPosition() {
  const [scrollPositionX, setScrollPositionX] = useState(0);
  const [scrollPositionY, setScrollPositionY] = useState(0);

  useEffect(()=> {
    const scrollListener = () => {
      setScrollPositionX(window.scrollX)
      setScrollPositionY(window.scrollY)
    }
    window.addEventListener("scroll", scrollListener)
    return () => window.removeEventListener("scroll", scrollListener)
  },[]);

  return {scrollPositionX, scrollPositionY};
}

export default useScrollPosition