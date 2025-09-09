import { useEffect } from "react";

function Effect() {
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Interval running...");
    }, 1000);

    // BUG: cleanup missing!
    // Normally we should write:
     return () => clearInterval(interval);
  }, []);

  return <div>Check the console logs</div>;
}

export default Effect;
