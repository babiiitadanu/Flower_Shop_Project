import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

function ItemSlider({ items, renderItem, perView = 4, arrowTop = "50%" }) {
  const [visible, setVisible] = useState(perView);
  const [start, setStart] = useState(0);

  // Screen chhoti ho to kam cards dikhte hain
  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      setVisible(w >= 992 ? perView : w >= 576 ? 2 : 1);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, [perView]);

  const maxStart = Math.max(0, items.length - visible);
  const safeStart = Math.min(start, maxStart);

  const prev = () => setStart(safeStart === 0 ? maxStart : safeStart - 1);
  const next = () => setStart(safeStart >= maxStart ? 0 : safeStart + 1);

  return (
    <div className="islider">
      <button
        type="button"
        className="islider-arrow islider-prev"
        style={{ top: arrowTop }}
        onClick={prev}
        aria-label="Previous"
      >
        <FiChevronLeft size={18} />
      </button>

      <div className="islider-view">
        <div
          className="islider-track"
          style={{ transform: `translateX(-${safeStart * (100 / visible)}%)` }}
        >
          {items.map((item) => (
            <div key={item.id} className="islider-item" style={{ flex: `0 0 ${100 / visible}%` }}>
              {renderItem(item)}
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="islider-arrow islider-next"
        style={{ top: arrowTop }}
        onClick={next}
        aria-label="Next"
      >
        <FiChevronRight size={18} />
      </button>
    </div>
  );
}

export default ItemSlider;