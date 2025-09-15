import { useParams, Link } from "react-router-dom";
import { getProductById } from "@shared/products";
import {
  ArrowLeft,
  ShoppingCart,
  Star,
  Coffee,
  MapPin,
  Thermometer,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEffect, useRef, useCallback, useMemo, useState } from "react";
import { useCart } from "@/contexts/CartContext";

export default function ProductDetail() {
  const { productId } = useParams<{ productId: string }>();
  const product = productId ? getProductById(productId) : null;
  const heroRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const { addToCart, cartItem, setIsCartOpen } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const isInCart = cartItem?.product.id === product?.id;

  // Prevent auto-scroll to top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [productId]);

  // Optimized intersection observer with proper cleanup
  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) {
          entry.target.classList.add("animate-in");
          entry.target.setAttribute("data-animated", "true");
        }
      });
    },
    [],
  );

  const observerOptions = useMemo(
    () => ({
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }),
    [],
  );

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    const elementsToObserve: Element[] = [];

    try {
      observer = new IntersectionObserver(handleIntersection, observerOptions);

      const elements = [heroRef.current, detailsRef.current, storyRef.current];
      elements.forEach((el) => {
        if (
          el &&
          el instanceof HTMLElement &&
          !el.getAttribute("data-animated")
        ) {
          observer!.observe(el);
          elementsToObserve.push(el);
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
  }, [handleIntersection, observerOptions, productId]);

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Product Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            The product you're looking for doesn't exist.
          </p>
          <Link to="/shop">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Shop
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-2 md:px-4 py-3 md:py-4">
          <Link
            to="/shop"
            className="inline-flex items-center text-koffee-dark-blue hover:text-koffee-purple transition-colors"
          >
            <ArrowLeft className="w-4 md:w-5 h-4 md:h-5 mr-1 md:mr-2" />
            <span className="text-sm md:text-base">Back to Shop</span>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="opacity-0 translate-y-4 transition-all duration-700 ease-out"
      >
        <div className="container mx-auto px-2 md:px-4 py-6 md:py-12">
          <div className="grid lg:grid-cols-2 gap-6 md:gap-12 items-center">
            {/* Product Image */}
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden bg-koffee-gray p-4 md:p-8">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -top-2 md:-top-4 -right-2 md:-right-4 bg-koffee-green rounded-full w-12 md:w-16 h-12 md:h-16 flex items-center justify-center shadow-lg">
                <Coffee className="w-6 md:w-8 h-6 md:h-8 text-koffee-dark-blue" />
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-4 md:space-y-6">
              <div>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-koffee-dark-blue mb-3 md:mb-4 font-archivo">
                  {product.name}
                </h1>
                <p className="text-base md:text-xl text-koffee-text-gray leading-relaxed mb-4 md:mb-6">
                  {product.fullDescription}
                </p>
                <div className="bg-white/50 rounded-2xl p-4 md:p-6 backdrop-blur-sm">
                  <p className="text-sm md:text-base text-koffee-text-gray leading-relaxed">
                    {product.detailedDescription}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                  <span className="ml-2 text-koffee-text-gray">(4.9/5)</span>
                </div>
              </div>

              {/* Sample Limit Notice */}
              <div className="bg-koffee-orange/10 border border-koffee-orange/20 rounded-2xl p-3 md:p-4">
                <div className="flex items-center gap-2 text-koffee-orange">
                  <div>
                    <p className="text-sm md:text-base font-semibold">Free Sample Limit</p>
                    <p className="text-xs md:text-sm opacity-90">1 sample per household • No payment required • Worldwide shipping • Sample size: 250g</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-lg md:text-2xl font-bold text-koffee-green bg-koffee-green/10 px-4 md:px-6 py-2 md:py-3 rounded-full">
                  Free Sample • 250g
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                  {isInCart ? (
                    <Button
                      size="lg"
                      onClick={() => setIsCartOpen(true)}
                      className="bg-koffee-green hover:bg-koffee-green/90 text-koffee-dark-blue px-6 md:px-8 py-4 md:py-6 text-base md:text-lg w-full md:w-auto"
                    >
                      <Check className="w-4 md:w-5 h-4 md:h-5 mr-2" />
                      In Cart
                    </Button>
                  ) : (
                    <Button
                      size="lg"
                      onClick={() => {
                        addToCart(product);
                        setJustAdded(true);
                        setTimeout(() => setJustAdded(false), 2000);
                      }}
                      className="bg-koffee-purple hover:bg-koffee-purple/90 text-white px-6 md:px-8 py-4 md:py-6 text-base md:text-lg w-full md:w-auto"
                    >
                      <ShoppingCart className="w-4 md:w-5 h-4 md:h-5 mr-2" />
                      {justAdded ? "Added!" : "Get Free Sample"}
                    </Button>
                  )}
                </div>
              </div>

              {/* Quick Info Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                <div className="bg-white rounded-xl p-4 text-center border">
                  <MapPin className="w-6 h-6 text-koffee-purple mx-auto mb-2" />
                  <p className="text-xs text-koffee-text-gray mb-1">Origin</p>
                  <p className="text-sm font-semibold text-koffee-dark-blue">
                    {product.origin}
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4 text-center border">
                  <Thermometer className="w-6 h-6 text-koffee-orange mx-auto mb-2" />
                  <p className="text-xs text-koffee-text-gray mb-1">Roast</p>
                  <p className="text-sm font-semibold text-koffee-dark-blue">
                    {product.roastLevel}
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4 text-center border">
                  <Coffee className="w-6 h-6 text-koffee-brown mx-auto mb-2" />
                  <p className="text-xs text-koffee-text-gray mb-1">Altitude</p>
                  <p className="text-sm font-semibold text-koffee-dark-blue">
                    {product.altitude}
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4 text-center border">
                  <Star className="w-6 h-6 text-koffee-green mx-auto mb-2" />
                  <p className="text-xs text-koffee-text-gray mb-1">Process</p>
                  <p className="text-sm font-semibold text-koffee-dark-blue">
                    {product.processingMethod.split(" ")[0]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section
        ref={detailsRef}
        className="opacity-0 translate-y-4 transition-all duration-700 ease-out"
      >
        <div className="bg-koffee-gray py-8 md:py-16">
          <div className="container mx-auto px-2 md:px-4">
            <div className="grid lg:grid-cols-2 gap-6 md:gap-12">
              {/* Tasting Notes & Flavor Profile */}
              <div className="bg-white rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-koffee-dark-blue mb-6">
                  Tasting Notes & Flavor Profile
                </h3>
                <div className="flex flex-wrap gap-3 mb-8">
                  {product.tastingNotes.map((note, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-koffee-green text-koffee-dark-blue px-3 py-1"
                    >
                      {note}
                    </Badge>
                  ))}
                </div>

                {/* Flavor Profile Bars */}
                <div className="space-y-4 mb-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-koffee-dark-blue">
                        Intensity
                      </span>
                      <span className="text-sm text-koffee-text-gray">
                        {product.intensity}/10
                      </span>
                    </div>
                    <div className="w-full bg-koffee-gray rounded-full h-2">
                      <div
                        className="bg-koffee-purple h-2 rounded-full transition-all duration-500"
                        style={{ width: `${product.intensity * 10}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-koffee-dark-blue">
                        Acidity
                      </span>
                      <span className="text-sm text-koffee-text-gray">
                        {product.acidity}/10
                      </span>
                    </div>
                    <div className="w-full bg-koffee-gray rounded-full h-2">
                      <div
                        className="bg-koffee-orange h-2 rounded-full transition-all duration-500"
                        style={{ width: `${product.acidity * 10}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-koffee-dark-blue">
                        Body
                      </span>
                      <span className="text-sm text-koffee-text-gray">
                        {product.body}/10
                      </span>
                    </div>
                    <div className="w-full bg-koffee-gray rounded-full h-2">
                      <div
                        className="bg-koffee-brown h-2 rounded-full transition-all duration-500"
                        style={{ width: `${product.body * 10}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-koffee-dark-blue">
                        Sweetness
                      </span>
                      <span className="text-sm text-koffee-text-gray">
                        {product.sweetness}/10
                      </span>
                    </div>
                    <div className="w-full bg-koffee-gray rounded-full h-2">
                      <div
                        className="bg-koffee-green h-2 rounded-full transition-all duration-500"
                        style={{ width: `${product.sweetness * 10}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-koffee-dark-blue mb-2">
                      Varietals
                    </h4>
                    <p className="text-koffee-text-gray">
                      {product.varietals.join(", ")}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-koffee-dark-blue mb-2">
                      Harvest Season
                    </h4>
                    <p className="text-koffee-text-gray">{product.harvest}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-koffee-dark-blue mb-2">
                      Processing Method
                    </h4>
                    <p className="text-koffee-text-gray">
                      {product.processingMethod}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-koffee-dark-blue mb-2">
                      Growing Altitude
                    </h4>
                    <p className="text-koffee-text-gray">{product.altitude}</p>
                  </div>
                </div>
              </div>

              {/* Brewing Tips */}
              <div className="bg-white rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-koffee-dark-blue mb-6">
                  Brewing Tips
                </h3>
                <div className="prose prose-sm text-koffee-text-gray">
                  <p>{product.brewingTips}</p>
                </div>
                <div className="mt-6 p-4 bg-koffee-gray rounded-xl">
                  <h4 className="font-semibold text-koffee-dark-blue mb-2">
                    Pro Tip
                  </h4>
                  <p className="text-sm text-koffee-text-gray">
                    For the best experience, grind your beans just before
                    brewing and use filtered water for optimal flavor
                    extraction.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section
        ref={storyRef}
        className="opacity-0 translate-y-4 transition-all duration-700 ease-out"
      >
        <div className="container mx-auto px-2 md:px-4 py-8 md:py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-koffee-dark-blue mb-6 md:mb-8">
              The Story Behind {product.name}
            </h3>
            <div className="prose prose-sm md:prose-lg mx-auto text-koffee-text-gray leading-relaxed">
              <p className="text-sm md:text-base">{product.story}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-koffee-dark-blue py-8 md:py-16">
        <div className="container mx-auto px-2 md:px-4 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4">
            Ready to Experience {product.name}?
          </h3>
          <p className="text-sm md:text-base text-koffee-gray mb-6 md:mb-8 max-w-2xl mx-auto px-4">
            Join thousands of coffee lovers who have made {product.name} their
            daily ritual. Order now and taste the difference quality makes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4">
            {isInCart ? (
              <Button
                size="lg"
                onClick={() => setIsCartOpen(true)}
                className="bg-koffee-green text-koffee-dark-blue hover:bg-koffee-green/90 px-6 md:px-8 py-4 md:py-6 text-base md:text-lg"
              >
                <Check className="w-4 md:w-5 h-4 md:h-5 mr-2" />
                In Cart
              </Button>
            ) : (
              <Button
                size="lg"
                onClick={() => {
                  addToCart(product);
                  setJustAdded(true);
                  setTimeout(() => setJustAdded(false), 2000);
                }}
                className="bg-koffee-green text-koffee-dark-blue hover:bg-koffee-green/90 px-6 md:px-8 py-4 md:py-6 text-base md:text-lg"
              >
                <ShoppingCart className="w-4 md:w-5 h-4 md:h-5 mr-2" />
                {justAdded ? "Added!" : "Get Free Sample"}
              </Button>
            )}
            <Link to="/shop">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-koffee-dark-blue px-6 md:px-8 py-4 md:py-6 text-base md:text-lg"
              >
                Explore More Coffees
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
