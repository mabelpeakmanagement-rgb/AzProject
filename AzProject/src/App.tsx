import { useState, useRef, useEffect } from 'react'
import gsap from "gsap";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const titleRef = useRef<HTMLHeadingElement>(null);

  // useEffect(() => {
  //   if (!titleRef.current) return;

  //   gsap.fromTo(
  //     titleRef.current,
  //     { opacity: 0, y: 50 },
  //     { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
  //   );
  // }, []);

  useEffect(() => {
    gsap.to(document.body, {
      backgroundColor: "red",
      duration: 10,
      ease: "power2.out",
    });
  }, []);

  return (
    <>
      <div ref={titleRef}>
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
    </>
  )
}

export default App
