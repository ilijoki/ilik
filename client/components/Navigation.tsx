import { Link } from "react-router-dom";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-2 md:p-10">
      <div className="max-w-[2560px] mx-auto">
        <div className="flex justify-between items-center bg-koffee-green rounded-[30px] md:rounded-[60px] px-4 md:px-10 py-3 md:py-[18px]">
          <div className="flex items-center">
            <svg
              width="53"
              height="21"
              viewBox="0 0 53 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-[32px] md:w-[52px] h-3 md:h-5"
            >
              <g clipPath="url(#clip0_1_4453)">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M21.8751 19.7839C21.4459 19.5315 21.1332 19.1205 21.0042 18.6396C20.8752 18.1587 20.9403 17.6464 21.1856 17.213L30.1026 1.55584C30.2232 1.3428 30.385 1.1559 30.5786 1.00604C30.7722 0.85617 30.9937 0.746336 31.2302 0.682934C31.4667 0.619532 31.7134 0.60383 31.956 0.636743C32.1986 0.669656 32.4322 0.750526 32.6433 0.874641C33.0726 1.12725 33.3853 1.53849 33.5141 2.01963C33.6429 2.50078 33.5774 3.01327 33.3318 3.44656L24.4158 19.1038C24.2951 19.3167 24.1332 19.5035 23.9396 19.6533C23.7459 19.803 23.5244 19.9128 23.288 19.9761C23.0515 20.0394 22.8048 20.055 22.5622 20.022C22.3197 19.989 22.0861 19.9081 21.8751 19.7839ZM39.0455 18.6919V0.942241H43.607V14.8928H52.5V18.6909H39.0455V18.6919ZM0.5 1.75032V18.8968H4.96784V14.429L7.81328 11.8082L12.1314 18.8968H17.4229L10.9083 8.76304L17.2981 1.74928H11.757L4.96784 9.36208V1.74928H0.5V1.75032Z"
                  fill="#1D1A40"
                />
              </g>
              <defs>
                <clipPath id="clip0_1_4453">
                  <rect
                    width="52"
                    height="19.76"
                    fill="white"
                    transform="translate(0.5 0.619995)"
                  />
                </clipPath>
              </defs>
            </svg>
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            <Link
              to="/"
              className="text-koffee-dark-blue font-inter font-semibold text-sm md:text-base leading-5 md:leading-6"
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="text-koffee-dark-blue font-inter font-semibold text-sm md:text-base leading-5 md:leading-6"
            >
              Shop
            </Link>
            <Link
              to="/contact"
              className="text-koffee-dark-blue font-inter font-semibold text-sm md:text-base leading-5 md:leading-6"
            >
              Contact
            </Link>
            <Link
              to="/faq"
              className="text-koffee-dark-blue font-inter font-semibold text-sm md:text-base leading-5 md:leading-6"
            >
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
