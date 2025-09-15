import { Link } from "react-router-dom";
import { getAllProducts } from "@shared/products";
import { useEffect, useRef, useCallback, useMemo, type CSSProperties } from "react";

export default function ProductGrid() {
  const products = getAllProducts();
  const gridRef = useRef<HTMLDivElement>(null);

  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry, index) => {
        if (
          entry.isIntersecting &&
          entry.target instanceof HTMLElement &&
          !entry.target.getAttribute("data-animated")
        ) {
          setTimeout(() => {
            if (entry.target instanceof HTMLElement) {
              entry.target.classList.add("animate-in");
              entry.target.setAttribute("data-animated", "true");
            }
          }, index * 50);
        }
      });
    },
    [],
  );

  const observerOptions = useMemo(
    () => ({
      threshold: 0.1,
      rootMargin: "0px 0px -30px 0px",
    }),
    [],
  );

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    const elementsToObserve: Element[] = [];

    try {
      observer = new IntersectionObserver(handleIntersection, observerOptions);

      const productCards = gridRef.current?.querySelectorAll(".product-card");
      productCards?.forEach((card) => {
        if (
          card instanceof HTMLElement &&
          !card.getAttribute("data-animated")
        ) {
          observer!.observe(card);
          elementsToObserve.push(card);
        }
      });
    } catch (error) {
      console.warn("IntersectionObserver failed to initialize:", error);
    }

    return () => {
      if (observer) {
        try {
          elementsToObserve.forEach((el) => {
            if (el && observer) {
              observer.unobserve(el);
            }
          });
          observer.disconnect();
        } catch (error) {
          console.warn("Error cleaning up IntersectionObserver:", error);
        }
      }
    };
  }, [handleIntersection, observerOptions]);

  const getImageStyle = (id: string): CSSProperties | undefined => {
    switch (id) {
      case "kozmo":
        return { width: "83%", margin: "-1px 0 -2px 26px" };
      case "lunar":
      case "the-one":
      case "artem":
        return { width: "83%", marginLeft: 26 } as CSSProperties;
      case "naiss":
        return {
          height: "104%",
          width: "137%",
          maxWidth: "121%",
          minHeight: 0,
          margin: "0 -23px 0 -29px",
        } as CSSProperties;
      case "krishna":
        return { width: "80%", marginLeft: 29 } as CSSProperties;
      default:
        return undefined;
    }
  };

  const getTitleText = (id: string, fallback: string): string => {
    // Always use the product name for consistency
    return fallback;
  };

  const getTitleStyle = (id: string): CSSProperties | undefined => {
    // Consistent styling for all product names using the app's design system
    return {
      color: "rgb(26, 26, 26)",
      fontSize: "18px",
      fontWeight: 600,
      lineHeight: "28px",
      fontFamily: "Archivo, sans-serif",
      marginBottom: "8px",
    } as CSSProperties;
  };

  return (
    <section className="bg-koffee-gray rounded-3xl p-4">
      <div className="text-center py-10 md:py-20 px-4">
        <div className="flex justify-center mb-5">
          <div className="w-[40px] md:w-[60px] h-[40px] md:h-[60px] bg-koffee-green rounded-full border border-koffee-dark-blue flex items-center justify-center relative">
            <svg
              width="60"
              height="61"
              viewBox="0 0 60 61"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_1_4231)">
                <path
                  d="M0.382004 30.4999C0.382004 14.1469 13.639 0.889893 29.992 0.889893C46.346 0.889893 59.603 14.1469 59.603 30.4999C59.603 46.8529 46.346 60.1099 29.992 60.1099C13.639 60.1099 0.382004 46.8529 0.382004 30.4999Z"
                  fill="#93F3AA"
                  stroke="#1D1A40"
                  strokeWidth="0.779221"
                  strokeLinejoin="round"
                />
                <path
                  d="M21.195 24.645C21.195 18.214 22.403 13 23.893 13C25.382 13 26.59 18.214 26.59 24.645C26.59 31.076 25.382 36.29 23.893 36.29C22.403 36.29 21.195 31.076 21.195 24.645Z"
                  fill="#1D1A40"
                  stroke="#1D1A40"
                  strokeWidth="0.48"
                  strokeLinejoin="round"
                />
                <path
                  d="M33.949 24.645C33.949 18.214 35.157 13 36.647 13C38.136 13 39.344 18.214 39.344 24.645C39.344 31.076 38.136 36.29 36.647 36.29C35.157 36.29 33.949 31.076 33.949 24.645Z"
                  fill="#1D1A40"
                  stroke="#1D1A40"
                  strokeWidth="0.48"
                  strokeLinejoin="round"
                />
                <path
                  d="M49.601 38.79C46.433 45.661 38.849 50.5 29.996 50.5C21.143 50.5 13.559 45.661 10.391 38.79M49.601 38.79C50.27 39.176 51.034 39.177 51.543 38.847M49.601 38.79C48.932 38.404 48.55 37.743 48.581 37.137M10.391 38.79C9.722 39.176 8.959 39.177 8.449 38.847M10.391 38.79C11.06 38.403 11.443 37.743 11.412 37.137"
                  stroke="#1D1A40"
                  strokeWidth="0.779221"
                  strokeLinejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_1_4231">
                  <rect
                    width="60"
                    height="60"
                    fill="white"
                    transform="translate(0 0.5)"
                  />
                </clipPath>
              </defs>
            </svg>
          </div>
        </div>

        <h2 className="text-koffee-dark-blue font-inter text-[28px] md:text-[56px] font-bold leading-[32px] md:leading-[60px] tracking-[-1px] md:tracking-[-2.24px] max-w-[300px] md:max-w-[545px] mx-auto">
          Roasted goodness to your doorstep!
        </h2>
      </div>

      <div
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4"
      >
        {products.map((product) => {
          const titleText = getTitleText(product.id, product.name);
          const titleStyle = getTitleStyle(product.id);
          const imageStyle = getImageStyle(product.id);
          return (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="product-card opacity-0 translate-y-4 transition-all duration-500 ease-out group"
            >
              <div className="bg-white rounded-2xl overflow-hidden transform group-hover:scale-[1.02] group-hover:shadow-xl transition-all duration-300">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    style={imageStyle}
                  />
                </div>
                <div className="p-4 md:p-6">
                  <div className="mb-2">
                    <h3
                      className="text-koffee-dark-blue font-semibold text-base md:text-lg font-archivo mb-2"
                      style={titleStyle}
                    >
                      {titleText}
                    </h3>
                    {product.id === "krishna" && (
                      <span style={{ color: "rgb(126, 211, 33)" }}>New</span>
                    )}
                    <div className="bg-koffee-green/20 text-koffee-dark-blue px-2 md:px-3 py-1 rounded-full inline-block ml-2">
                      <span className="text-xs md:text-sm font-semibold">
                        Free Sample • 250g
                      </span>
                    </div>
                  </div>
                  <p className="text-koffee-text-gray text-xs md:text-sm font-normal leading-5 md:leading-6 mb-3">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {product.tastingNotes.slice(0, 2).map((note, noteIndex) => (
                      <span
                        key={noteIndex}
                        className="text-[10px] md:text-xs bg-koffee-green/20 text-koffee-dark-blue px-2 py-1 rounded-full"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
