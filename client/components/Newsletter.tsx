export default function Newsletter() {
  return (
    <section className="bg-koffee-green rounded-3xl py-24 px-4">
      <div className="max-w-[520px] mx-auto text-center">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-koffee-dark-blue font-inter text-[56px] font-bold leading-[60px] tracking-[-2.24px] mb-4">
            Stay in touch!
          </h2>
          <p className="text-koffee-dark-blue font-inter text-base font-semibold leading-6 opacity-70">
            Latest offers, news, & goodies to your inbox.
          </p>
        </div>

        {/* Newsletter Form */}
        <div className="relative">
          <div className="bg-white rounded-full p-6 flex items-center">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-transparent text-koffee-text-gray font-inter text-base font-normal outline-none placeholder:text-koffee-text-gray"
            />
            <button className="bg-koffee-purple text-white font-inter text-base font-bold leading-6 px-5 py-[14px] rounded-full ml-4 hover:bg-opacity-90 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
