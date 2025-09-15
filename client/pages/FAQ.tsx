import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQItem[] = [
  // About the Free Offer
  {
    id: "offer-1",
    category: "About the Free Offer",
    question: "Is the coffee sample really 100% free?",
    answer: "Yes, absolutely! Our coffee sample is completely free with no hidden fees, no shipping charges, and no payment information required. We cover all costs including packaging and worldwide shipping. There are no tricks, no fine print, and no catch. We're genuinely offering you the chance to try our premium coffee at zero cost to you."
  },
  {
    id: "offer-2",
    category: "About the Free Offer",
    question: "Why are you giving away free coffee?",
    answer: "We're confident in the exceptional quality of our coffee and believe that once you taste it, you'll want to become a regular customer. This free sample is our way of introducing you to our brand and letting our product speak for itself. We'd rather invest in giving you a great first experience than spending money on traditional advertising."
  },
  {
    id: "offer-3",
    category: "About the Free Offer",
    question: "Will I be automatically enrolled in a subscription or charged later?",
    answer: "Absolutely not! This is a one-time free sample with no strings attached. There are no automatic subscriptions, no recurring charges, and no future commitments of any kind. You will never be charged unless you explicitly decide to place a paid order in the future. We don't even ask for payment information when you request your free sample."
  },
  {
    id: "offer-4",
    category: "About the Free Offer",
    question: "How often can I order a free sample?",
    answer: "We limit one free sample per household to ensure everyone gets a fair chance to try our coffee. This helps us manage costs while reaching as many coffee lovers as possible. If you live with others, each person can request their own sample using a different email address."
  },
  {
    id: "offer-5",
    category: "About the Free Offer",
    question: "What happens after I receive my free sample?",
    answer: "Nothing happens automatically! You're free to enjoy your coffee with no obligations. If you love it and want to order more, you can visit our website and place an order. If it's not for you, that's perfectly fine too - you're under no obligation to do anything. We may send you occasional emails about our products, but you can unsubscribe at any time."
  },

  // About Our Coffee
  {
    id: "coffee-1",
    category: "About Our Coffee",
    question: "What type of coffee will I receive in my free sample?",
    answer: "You can choose from our full range of premium single-origin coffees. Each option features beans sourced from the world's finest coffee-growing regions including Ethiopia, Colombia, Guatemala, Brazil, and more. All our coffees are specialty-grade, ethically sourced, and roasted to perfection by our expert roasters."
  },
  {
    id: "coffee-2",
    category: "About Our Coffee",
    question: "How much coffee is in the free sample?",
    answer: "Each free sample contains approximately 50-60 grams of whole bean coffee, which is enough to brew 3-4 cups of delicious coffee. This gives you multiple opportunities to taste and evaluate the coffee, try different brewing methods, and really get a feel for the flavor profile."
  },
  {
    id: "coffee-3",
    category: "About Our Coffee",
    question: "Is the coffee freshly roasted?",
    answer: "Absolutely! We roast our coffee in small batches to ensure maximum freshness. Your sample will be roasted within 7-10 days of being shipped to you, and we include the roast date on every package. We never send stale or old coffee - freshness is crucial to the coffee experience we want to share with you."
  },
  {
    id: "coffee-4",
    category: "About Our Coffee",
    question: "Do you offer different roast levels?",
    answer: "Yes! We offer light, medium, and dark roast options across our range. Each product page clearly indicates the roast level and includes detailed tasting notes. Whether you prefer bright and fruity light roasts, balanced medium roasts, or bold dark roasts, we have options that will suit your taste preferences."
  },
  {
    id: "coffee-5",
    category: "About Our Coffee",
    question: "Where do you source your coffee beans?",
    answer: "We source our beans directly from small farms and cooperatives in renowned coffee-growing regions worldwide. Our partnerships ensure fair trade practices and sustainable farming methods. Each coffee comes with detailed information about its origin, processing method, altitude, and the story of the farmers who grew it."
  },

  // Shipping & Delivery
  {
    id: "shipping-1",
    category: "Shipping & Delivery",
    question: "Where do you ship free samples?",
    answer: "We ship worldwide! Our free coffee samples are available to customers in the United States, Canada, United Kingdom, European Union, Australia, Japan, and many other countries. If you're unsure whether we ship to your location, simply try placing an order - our system will let you know if we can deliver to your address."
  },
  {
    id: "shipping-2",
    category: "Shipping & Delivery",
    question: "How long does shipping take?",
    answer: "Shipping times vary by location: 5-7 business days within the US, 7-10 business days to Canada and UK, 10-14 business days to EU, Australia, and other international destinations. We'll send you tracking information once your sample ships so you can monitor its progress."
  },
  {
    id: "shipping-3",
    category: "Shipping & Delivery",
    question: "How is the coffee packaged for shipping?",
    answer: "Your coffee sample comes in a premium, sealed package designed to preserve freshness during shipping. We use nitrogen-flushed bags with one-way valves to maintain optimal flavor. The package includes brewing instructions, information about the coffee's origin and flavor profile, and tips for getting the best taste from your sample."
  },
  {
    id: "shipping-4",
    category: "Shipping & Delivery",
    question: "What if my free sample doesn't arrive or is damaged?",
    answer: "If your sample doesn't arrive within the expected timeframe or arrives damaged, please contact us immediately. We'll investigate the issue and send you a replacement sample at no cost. We want to ensure you have a great experience with our coffee, and we'll make it right if anything goes wrong with delivery."
  },

  // Ordering Process
  {
    id: "ordering-1",
    category: "Ordering Process",
    question: "How do I order my free coffee sample?",
    answer: "It's simple! Browse our coffee selection, click on the coffee you'd like to try, then click 'Get Free Sample' to add it to your cart. Proceed to checkout where you'll enter your shipping information (no payment information required). Confirm your order and we'll ship your sample within 1-2 business days."
  },
  {
    id: "ordering-2",
    category: "Ordering Process",
    question: "What information do I need to provide?",
    answer: "We only need basic shipping information: your name, shipping address, email address, and phone number (for delivery purposes). We don't ask for payment information, social security numbers, or any other sensitive data. We collect only what's necessary to send you your free coffee sample."
  },
  {
    id: "ordering-3",
    category: "Ordering Process",
    question: "Can I choose which coffee I want to sample?",
    answer: "Yes! You can browse our entire selection and choose any coffee that interests you. Each product page includes detailed descriptions, tasting notes, roast level, origin information, and customer reviews to help you make your choice. Pick the one that sounds most appealing to your taste preferences."
  },
  {
    id: "ordering-4",
    category: "Ordering Process",
    question: "Can I order multiple different coffee samples?",
    answer: "Currently, we limit the free offer to one sample per household. However, you can choose any coffee from our entire range for your free sample. If you're interested in trying multiple varieties, we offer discounted sample packs for purchase, or you can wait and order your free sample from a different coffee after trying your first one."
  },

  // Privacy & Security
  {
    id: "privacy-1",
    category: "Privacy & Security",
    question: "What do you do with my personal information?",
    answer: "We take your privacy seriously. Your information is used solely for processing and shipping your free coffee sample. We may send occasional emails about our products, but you can unsubscribe at any time. We never sell, rent, or share your personal information with third parties for marketing purposes. You can read our full privacy policy for more details."
  },
  {
    id: "privacy-2",
    category: "Privacy & Security",
    question: "Is my information secure?",
    answer: "Yes, we use industry-standard security measures to protect your information. Our website uses SSL encryption, and we follow best practices for data storage and handling. Since we don't collect payment information for free samples, your financial data is never at risk through our free sample program."
  },
  {
    id: "privacy-3",
    category: "Privacy & Security",
    question: "Can I delete my information after receiving my sample?",
    answer: "Absolutely! You can request to have your information deleted from our system at any time by contacting our customer service team. We respect your right to privacy and will promptly remove your data upon request, subject to any legal requirements for record keeping."
  },

  // About Our Company
  {
    id: "company-1",
    category: "About Our Company",
    question: "Who are you and why should I trust you?",
    answer: "We're a specialty coffee company dedicated to bringing exceptional coffee experiences to people worldwide. We've been in the coffee business for over a decade, working directly with farmers and perfecting our roasting craft. Our free sample program is part of our commitment to letting our quality speak for itself rather than relying on pushy sales tactics."
  },
  {
    id: "company-2",
    category: "About Our Company",
    question: "How do you make money if you're giving away free coffee?",
    answer: "Great question! We invest in free samples because we're confident that many people who try our coffee will love it and become paying customers. The cost of the free samples is our marketing investment - instead of spending on ads, we let our product create satisfied customers who often become advocates for our brand."
  },
  {
    id: "company-3",
    category: "About Our Company",
    question: "Do you have any certifications or quality standards?",
    answer: "Yes! Our coffee is certified organic where applicable, and we maintain fair trade relationships with our grower partners. We're members of the Specialty Coffee Association and follow their quality standards. Our roastery is licensed and inspected, and we maintain strict quality control throughout our entire process."
  },

  // Coffee Preparation
  {
    id: "preparation-1",
    category: "Coffee Preparation",
    question: "How should I prepare my coffee sample for the best taste?",
    answer: "We include detailed brewing instructions with every sample! Generally, we recommend using a 1:15 to 1:17 coffee-to-water ratio (about 30g coffee to 500ml water), water heated to 195-205°F, and a brewing time of 4-6 minutes depending on your method. We provide specific guidance for French press, pour-over, drip coffee makers, and espresso preparation."
  },
  {
    id: "preparation-2",
    category: "Coffee Preparation",
    question: "Do I need special equipment to brew your coffee?",
    answer: "Not at all! Our coffee works great with any brewing method you prefer - drip coffee maker, French press, pour-over, or even a simple cup and hot water. We provide instructions for various brewing methods so you can use whatever equipment you have at home. Great coffee is about good beans, not expensive equipment."
  },
  {
    id: "preparation-3",
    category: "Coffee Preparation",
    question: "Should I grind the beans myself or can you pre-grind them?",
    answer: "We send whole beans by default because they stay fresh longer, but we're happy to grind your sample if you don't have a grinder at home. Just let us know in the order notes what brewing method you'll use (drip, French press, etc.) and we'll grind accordingly. However, whole beans will give you the freshest, best-tasting coffee."
  },

  // After Your Sample
  {
    id: "after-1",
    category: "After Your Sample",
    question: "What if I don't like the coffee I chose?",
    answer: "No problem at all! Coffee taste is very personal, and not every coffee will suit every palate. If your sample isn't to your liking, you're under no obligation to order more. We'd appreciate feedback about what you didn't like - it helps us improve and might help us recommend a different coffee that would be more suited to your preferences."
  },
  {
    id: "after-2",
    category: "After Your Sample",
    question: "If I love the coffee, how do I order more?",
    answer: "We're so glad you asked! Simply visit our website, find the coffee you loved, and place a regular order. We offer various sizes from 250g bags to 1kg bulk options. You can also sign up for our subscription service to receive fresh coffee regularly at a discount, but this is entirely optional and can be canceled anytime."
  },
  {
    id: "after-3",
    category: "After Your Sample",
    question: "Do you offer discounts for first-time purchasers?",
    answer: "Yes! Customers who try our free sample receive a special discount code for their first purchase. We also have a loyalty program where you earn points with every purchase that can be redeemed for discounts on future orders. We believe in rewarding our customers for giving us a try."
  }
];

const categories = [
  "About the Free Offer",
  "About Our Coffee", 
  "Shipping & Delivery",
  "Ordering Process",
  "Privacy & Security",
  "About Our Company",
  "Coffee Preparation",
  "After Your Sample"
];

export default function FAQ() {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const toggleItem = (id: string) => {
    setExpandedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const filteredFAQs = selectedCategory === "all" 
    ? faqData 
    : faqData.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="max-w-[2560px] mx-auto p-2 md:p-4 pt-20 md:pt-32 space-y-4 md:space-y-6">
        {/* Header */}
        <section className="bg-koffee-purple rounded-3xl py-16 md:py-28 px-8 md:px-28 text-center">
          <h1 className="text-white font-archivo text-[60px] md:text-[120px] font-semibold leading-[65px] md:leading-[130px] tracking-[-2px] md:tracking-[-5px] mb-4 md:mb-6">
            FREQUENTLY
            <br />
            ASKED QUESTIONS
          </h1>
          <p className="text-white font-inter text-[16px] md:text-[24px] font-medium leading-[20px] md:leading-[30px] tracking-[-0.5px] md:tracking-[-0.8px] max-w-[800px] mx-auto">
            Everything you need to know about our free coffee samples, our products, and our commitment to quality
          </p>
        </section>

        {/* Category Filter */}
        <section className="bg-koffee-gray rounded-3xl p-4 md:p-6">
          <div className="mb-6 md:mb-8">
            <h2 className="text-koffee-dark-blue font-archivo text-[18px] md:text-[24px] font-bold mb-4">
              Browse by Category
            </h2>
            <div className="flex flex-wrap gap-2 md:gap-3">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all ${
                  selectedCategory === "all"
                    ? "bg-koffee-green text-koffee-dark-blue"
                    : "bg-white text-koffee-dark-blue hover:bg-koffee-green/20"
                }`}
              >
                All Questions
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-koffee-green text-koffee-dark-blue"
                      : "bg-white text-koffee-dark-blue hover:bg-koffee-green/20"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Items */}
          <div className="space-y-3 md:space-y-4">
            {filteredFAQs.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden">
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full p-4 md:p-6 text-left flex justify-between items-start gap-4 hover:bg-koffee-green/5 transition-colors"
                >
                  <div className="flex-1">
                    <div className="text-koffee-green text-xs md:text-sm font-medium mb-1 md:mb-2">
                      {item.category}
                    </div>
                    <h3 className="text-koffee-dark-blue font-archivo text-[14px] md:text-[18px] font-bold leading-[18px] md:leading-[24px]">
                      {item.question}
                    </h3>
                  </div>
                  <div className="flex-shrink-0 mt-1">
                    {expandedItems.includes(item.id) ? (
                      <ChevronUp className="w-5 h-5 md:w-6 md:h-6 text-koffee-dark-blue" />
                    ) : (
                      <ChevronDown className="w-5 h-5 md:w-6 md:h-6 text-koffee-dark-blue" />
                    )}
                  </div>
                </button>
                
                {expandedItems.includes(item.id) && (
                  <div className="px-4 md:px-6 pb-4 md:pb-6 pt-0">
                    <div className="h-px bg-koffee-green/20 mb-4"></div>
                    <p className="text-koffee-dark-blue/80 font-inter text-[12px] md:text-[16px] font-normal leading-[16px] md:leading-[24px]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-gradient-to-br from-koffee-dark-blue to-koffee-blue rounded-3xl p-6 md:p-8 text-center">
          <h2 className="text-white font-archivo text-[20px] md:text-[32px] font-bold leading-[24px] md:leading-[38px] tracking-[-0.5px] md:tracking-[-1px] mb-3 md:mb-4">
            Still Have Questions?
          </h2>
          <p className="text-white/90 font-inter text-[12px] md:text-[16px] font-medium leading-4 md:leading-6 mb-4 md:mb-6 max-w-[600px] mx-auto">
            Can't find the answer you're looking for? Our friendly customer service team is here to help! 
            We typically respond within 24 hours and love talking about coffee.
          </p>
          <a
            href="/contact"
            className="inline-block bg-koffee-green text-koffee-dark-blue font-inter font-bold text-[14px] md:text-[16px] px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-koffee-green/90 transition-colors"
          >
            Contact Us
          </a>
        </section>

        <Footer />
      </main>
    </div>
  );
}
