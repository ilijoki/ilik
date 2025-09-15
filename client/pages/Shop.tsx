import { Link } from "react-router-dom";
import { getAllProducts } from "@shared/products";
import { useEffect, useRef, useCallback, useMemo } from "react";
import Navigation from "../components/Navigation";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

export default function Shop() {
  const products = getAllProducts();
  const heroRef = useRef<HTMLDivElement>(null);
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
          }, index * 100);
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
    // Prevent auto-scroll
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.warn("Scroll error:", error);
    }

    let observer: IntersectionObserver | null = null;
    const elementsToObserve: Element[] = [];

    try {
      observer = new IntersectionObserver(handleIntersection, observerOptions);

      // Observe hero section
      if (
        heroRef.current &&
        heroRef.current instanceof HTMLElement &&
        !heroRef.current.getAttribute("data-animated")
      ) {
        observer.observe(heroRef.current);
        elementsToObserve.push(heroRef.current);
      }

      // Observe product cards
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

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main className="max-w-[2560px] mx-auto p-2 md:p-4 pt-20 md:pt-32 space-y-4">
        {/* Hero Header */}
        <section
          ref={heroRef}
          className="bg-koffee-purple rounded-3xl py-16 md:py-28 px-8 md:px-28 text-center opacity-0 translate-y-4 transition-all duration-700 ease-out"
        >
          <div className="pt-4 md:pt-10">
            <h1 className="text-white font-archivo text-[80px] md:text-[175px] font-semibold leading-[85px] md:leading-[190px] tracking-[-3px] md:tracking-[-7px] mb-2">
              SHOP
            </h1>
            <p className="text-white font-inter text-[18px] md:text-[34px] font-bold leading-[22px] md:leading-[40px] tracking-[-0.5px] md:tracking-[-1.02px]">
              Goodness to your doorstep.
            </p>
          </div>
        </section>

        {/* Sample Limit Notice */}
        <section className="bg-koffee-green/10 border border-koffee-green/20 rounded-3xl p-4 md:p-6">
          <div className="text-center">
            <h3 className="text-koffee-dark-blue font-archivo text-[16px] md:text-[20px] font-bold mb-2">
              Free Sample Program
            </h3>
            <p className="text-koffee-dark-blue font-inter text-[12px] md:text-[14px] font-medium mb-1">
              <strong>Limit: 1 free sample per household</strong> • No payment required • Worldwide shipping included
            </p>
            <p className="text-koffee-dark-blue/80 font-inter text-[10px] md:text-[12px] font-medium">
              Choose your favorite coffee below and experience premium quality at zero cost
            </p>
          </div>
        </section>

        {/* Products Section */}
        <section className="bg-koffee-gray rounded-3xl p-2 md:p-4">
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 p-2 md:p-4"
          >
            {products.map((product, index) => (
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
                    />
                  </div>
                  <div className="p-4 md:p-6">
                    <div className="mb-2">
                      <h3 className="text-koffee-dark-blue font-inter text-sm md:text-base font-bold leading-5 md:leading-6 mb-1">
                        {product.name}
                      </h3>
                      <p className="text-koffee-text-gray text-xs md:text-sm font-normal leading-5 md:leading-6 mb-3">
                        {product.description}
                      </p>
                      <div className="bg-koffee-green/20 text-koffee-dark-blue px-2 md:px-3 py-1 rounded-full inline-block">
                        <span className="text-xs md:text-sm font-semibold">
                          Free Sample • 250g
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {product.tastingNotes
                        .slice(0, 2)
                        .map((note, noteIndex) => (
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
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section className="bg-gradient-to-br from-koffee-dark-blue to-koffee-blue rounded-3xl p-6 md:p-8">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-white font-archivo text-[24px] md:text-[42px] font-bold leading-[28px] md:leading-[48px] tracking-[-0.8px] md:tracking-[-1.5px] mb-3 md:mb-4">
              HOW TO GET YOUR FREE COFFEE
            </h2>
            <p className="text-white/90 font-inter text-[12px] md:text-[16px] font-medium leading-4 md:leading-6 max-w-[600px] mx-auto">
              Getting your free coffee sample is simple and takes just a few minutes. No tricks, no hidden fees, no subscriptions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* Step 1 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-koffee-green rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <span className="text-koffee-dark-blue font-archivo text-[18px] md:text-[24px] font-bold">1</span>
              </div>
              <h3 className="text-white font-archivo text-[14px] md:text-[18px] font-bold leading-[16px] md:leading-[22px] mb-2 md:mb-3">
                BROWSE & CHOOSE
              </h3>
              <p className="text-white/80 font-inter text-[10px] md:text-[14px] font-medium leading-3 md:leading-5">
                Explore our coffee selection and pick your favorite roast. Click on any product to learn more about its unique flavor profile.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-koffee-green rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <span className="text-koffee-dark-blue font-archivo text-[18px] md:text-[24px] font-bold">2</span>
              </div>
              <h3 className="text-white font-archivo text-[14px] md:text-[18px] font-bold leading-[16px] md:leading-[22px] mb-2 md:mb-3">
                ADD TO CART
              </h3>
              <p className="text-white/80 font-inter text-[10px] md:text-[14px] font-medium leading-3 md:leading-5">
                Click "Get Free Sample" and add your chosen coffee to the cart. You'll see it shows as FREE with no hidden charges.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-koffee-green rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <span className="text-koffee-dark-blue font-archivo text-[18px] md:text-[24px] font-bold">3</span>
              </div>
              <h3 className="text-white font-archivo text-[14px] md:text-[18px] font-bold leading-[16px] md:leading-[22px] mb-2 md:mb-3">
                COMPLETE ORDER
              </h3>
              <p className="text-white/80 font-inter text-[10px] md:text-[14px] font-medium leading-3 md:leading-5">
                Enter your shipping details and confirm. We'll send your free coffee sample straight to your door within 7-14 days.
              </p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 md:mt-8 bg-white/5 rounded-2xl p-4 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <h4 className="text-koffee-green font-archivo text-[14px] md:text-[18px] font-bold mb-2 md:mb-3">
                  What You Get:
                </h4>
                <ul className="space-y-1 md:space-y-2">
                  <li className="text-white/90 font-inter text-[10px] md:text-[14px] font-medium flex items-center">
                    <span className="text-koffee-green mr-2">•</span>
                    Sample size: 250g (enough for 3-4 cups)
                  </li>
                  <li className="text-white/90 font-inter text-[10px] md:text-[14px] font-medium flex items-center">
                    <span className="text-koffee-green mr-2">•</span>
                    Brewing instructions and tips
                  </li>
                  <li className="text-white/90 font-inter text-[10px] md:text-[14px] font-medium flex items-center">
                    <span className="text-koffee-green mr-2">•</span>
                    Information about the coffee's origin and roast
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-koffee-green font-archivo text-[14px] md:text-[18px] font-bold mb-2 md:mb-3">
                  What We Promise:
                </h4>
                <ul className="space-y-1 md:space-y-2">
                  <li className="text-white/90 font-inter text-[10px] md:text-[14px] font-medium flex items-center">
                    <span className="text-koffee-green mr-2">•</span>
                    100% free with no payment required
                  </li>
                  <li className="text-white/90 font-inter text-[10px] md:text-[14px] font-medium flex items-center">
                    <span className="text-koffee-green mr-2">•</span>
                    No automatic subscriptions or commitments
                  </li>
                  <li className="text-white/90 font-inter text-[10px] md:text-[14px] font-medium flex items-center">
                    <span className="text-koffee-green mr-2">•</span>
                    Your information stays private and secure
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Quick FAQ Section */}
        <section className="bg-koffee-green rounded-3xl p-6 md:p-8">
          <div className="text-center">
            <h2 className="text-koffee-dark-blue font-archivo text-[20px] md:text-[32px] font-bold leading-[24px] md:leading-[38px] tracking-[-0.5px] md:tracking-[-1px] mb-3 md:mb-4">
              Questions About Free Samples?
            </h2>
            <p className="text-koffee-dark-blue font-inter text-[12px] md:text-[16px] font-medium leading-4 md:leading-6 max-w-[500px] mx-auto mb-4 md:mb-6">
              Get answers to common questions about ordering, shipping, and our 100% free coffee sample program.
            </p>
            <a
              href="/faq"
              className="inline-block bg-koffee-dark-blue text-koffee-green font-archivo font-bold text-[14px] md:text-[18px] px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-koffee-dark-blue/90 transition-colors shadow-lg"
            >
              View All Frequently Asked Questions
            </a>
          </div>
        </section>

        <Newsletter />
        <Footer />
      </main>
    </div>
  );
}
