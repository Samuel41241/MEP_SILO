import { useEffect, useRef, useState } from "react";
import style from "./Stats.module.css";

const stats = [
  { id: 1, number: 386, suffix: "", label: "Apartments" },
  { id: 2, number: 56, suffix: "", label: "Partners" },
  { id: 3, number: 78, suffix: "K", label: "Customers" },
  { id: 4, number: 150, suffix: "", label: "Shops" },
];

// One number that counts up
function StatItem({ number, suffix, label, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return; // do nothing until the section is visible

    const duration = 2000; // 2 seconds
    const startTime = performance.now();
    let frame;

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1); // 0 to 1
      setCount(Math.round(number * progress));
      if (progress < 1) {
        frame = requestAnimationFrame(update); // run again on the next frame
      }
    }

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame); // cleanup
  }, [start, number]);

  return (
    <div className={style.item}>
      <h3 className={style.number}>
        {count}
        {suffix}
        <sup>+</sup>
      </h3>
      <p className={style.label}>{label}</p>
    </div>
  );
}

// The whole section
function Stats() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // only animate once
        }
      },
      { threshold: 0.4 }, // 40% of the section must be on screen
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={style.stats}>
      {stats.map((item) => (
        <StatItem key={item.id} {...item} start={visible} />
      ))}
    </section>
  );
}

export default Stats;
