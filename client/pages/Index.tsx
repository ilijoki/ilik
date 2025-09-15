import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import CardSections from '../components/CardSections';
import ProductGrid from '../components/ProductGrid';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="max-w-[2560px] mx-auto p-4 pt-32 space-y-4">
        <Hero />
        <CardSections />
        <ProductGrid />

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

          {/* CTA Button */}
          <div className="text-center mt-6 md:mt-8">
            <a
              href="/shop"
              className="inline-block bg-koffee-green text-koffee-dark-blue font-archivo font-bold text-[14px] md:text-[18px] px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-koffee-green/90 transition-colors shadow-lg"
            >
              Browse Coffee & Get Free Sample
            </a>
          </div>
        </section>

        {/* FAQ Preview Section */}
        <section className="bg-koffee-green rounded-3xl p-6 md:p-8">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-koffee-dark-blue font-archivo text-[24px] md:text-[42px] font-bold leading-[28px] md:leading-[48px] tracking-[-0.8px] md:tracking-[-1.5px] mb-3 md:mb-4">
              HAVE QUESTIONS?
            </h2>
            <p className="text-koffee-dark-blue font-inter text-[12px] md:text-[16px] font-medium leading-4 md:leading-6 max-w-[600px] mx-auto mb-4 md:mb-6">
              Get all your questions answered about our free coffee samples, shipping, and more.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
            <div className="bg-white/20 rounded-2xl p-4 md:p-6 text-center">
              <div className="text-koffee-dark-blue font-archivo text-[16px] md:text-[20px] font-bold mb-2">
                Is it really free?
              </div>
              <div className="text-koffee-dark-blue/80 font-inter text-[10px] md:text-[12px] font-medium">
                100% free with no hidden costs
              </div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4 md:p-6 text-center">
              <div className="text-koffee-dark-blue font-archivo text-[16px] md:text-[20px] font-bold mb-2">
                Worldwide shipping?
              </div>
              <div className="text-koffee-dark-blue/80 font-inter text-[10px] md:text-[12px] font-medium">
                Free delivery anywhere in 7-14 days
              </div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4 md:p-6 text-center">
              <div className="text-koffee-dark-blue font-archivo text-[16px] md:text-[20px] font-bold mb-2">
                Any commitments?
              </div>
              <div className="text-koffee-dark-blue/80 font-inter text-[10px] md:text-[12px] font-medium">
                No subscriptions or future charges
              </div>
            </div>
          </div>

          {/* FAQ CTA Button */}
          <div className="text-center">
            <a
              href="/faq"
              className="inline-block bg-koffee-dark-blue text-koffee-green font-archivo font-bold text-[14px] md:text-[18px] px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-koffee-dark-blue/90 transition-colors shadow-lg mr-4"
            >
              View All FAQs
            </a>
            <a
              href="/shop"
              className="inline-block bg-white text-koffee-dark-blue font-archivo font-bold text-[14px] md:text-[18px] px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-white/90 transition-colors shadow-lg"
            >
              Start Your Free Coffee Journey
            </a>
          </div>
        </section>

        <Newsletter />
        <Footer />
      </main>
    </div>
  );
}
