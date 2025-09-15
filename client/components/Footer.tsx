import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-koffee-purple rounded-3xl py-20 px-4">
      <div className="max-w-[400px] mx-auto text-center">
        {/* Smiley Icon */}
        <div className="flex justify-center mb-[13px]">
          <div className="w-[60px] h-[60px] bg-koffee-green rounded-full border border-koffee-dark-blue flex items-center justify-center opacity-[0.9838]">
            <svg width="60" height="61" viewBox="0 0 60 61" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_1_4367)">
                <path d="M0.623894 30.5001C0.623894 14.2779 13.7748 1.12695 29.997 1.12695C46.2202 1.12695 59.3711 14.2779 59.3711 30.5001C59.3711 46.7223 46.2202 59.8732 29.997 59.8732C13.7748 59.8732 0.623894 46.7223 0.623894 30.5001Z" fill="#93F3AA" stroke="#1D1A40" strokeWidth="0.772987" strokeLinejoin="round"/>
                <path d="M21.2704 24.6917C21.2704 18.3122 22.4687 13.1399 23.9468 13.1399C25.4239 13.1399 26.6222 18.3122 26.6222 24.6917C26.6222 31.0713 25.4239 36.2436 23.9468 36.2436C22.4687 36.2436 21.2704 31.0713 21.2704 24.6917Z" fill="#1D1A40" stroke="#1D1A40" strokeWidth="0.48" strokeLinejoin="round"/>
                <path d="M33.9224 24.6917C33.9224 18.3122 35.1207 13.1399 36.5988 13.1399C38.0759 13.1399 39.2742 18.3122 39.2742 24.6917C39.2742 31.0713 38.0759 36.2436 36.5988 36.2436C35.1207 36.2436 33.9224 31.0713 33.9224 24.6917Z" fill="#1D1A40" stroke="#1D1A40" strokeWidth="0.48" strokeLinejoin="round"/>
                <path d="M49.4491 38.7238C46.3065 45.5398 38.7832 50.3401 30.001 50.3401C21.2188 50.3401 13.6955 45.5398 10.5528 38.7238M49.4491 38.7238C50.1128 39.1067 50.8707 39.1077 51.3756 38.7803M49.4491 38.7238C48.7855 38.3408 48.4065 37.6851 48.4373 37.084M10.5528 38.7238C9.88917 39.1067 9.13228 39.1077 8.62636 38.7803M10.5528 38.7238C11.2165 38.3399 11.5964 37.6851 11.5657 37.084" stroke="#1D1A40" strokeWidth="0.772987" strokeLinejoin="round"/>
              </g>
              <defs>
                <clipPath id="clip0_1_4367">
                  <rect width="59.52" height="59.52" fill="white" transform="translate(0.244949 0.73999)"/>
                </clipPath>
              </defs>
            </svg>
          </div>
        </div>

        {/* Logo */}
        <div className="mb-[60px] opacity-[0.9755]">
          <svg 
            width="396" 
            height="146" 
            viewBox="0 0 396 146" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="w-[395px] h-auto mx-auto"
          >
            <g clipPath="url(#clip0_1_4377)">
              <path d="M326.882 1.86848H382.948V17.4167H347.706V26.3688H377.86V41.2568H347.706V51.151H383.608V66.6981H326.882V1.86848ZM265.475 1.86848H321.54V17.4167H286.299V26.3688H316.452V41.2568H286.299V51.151H322.2V66.6981H265.475V1.86848ZM209.22 1.86848H261.611V17.4167H230.045V28.5356H257.183V43.4247H230.045V66.6981H209.22V1.86848ZM152.967 1.86848H205.358V17.4167H173.791V28.5356H200.929V43.4247H173.791V66.6981H152.967V1.86848ZM113.295 0.738281C124.477 0.738281 133.114 3.59652 139.208 9.31299C145.301 15.0295 148.348 23.3536 148.348 34.2844C148.348 45.2141 145.301 53.5382 139.208 59.2547C133.114 64.9711 124.477 67.8294 113.295 67.8294C102.113 67.8294 93.4752 65.0023 87.3823 59.3482C81.3519 53.6318 78.3366 45.2775 78.3366 34.2844C78.3366 23.2902 81.3519 14.966 87.3823 9.31299C93.4752 3.59756 102.114 0.738281 113.295 0.738281ZM113.295 16.2865C108.834 16.2865 105.443 17.6371 103.118 20.3384C100.794 23.0396 99.6315 26.6828 99.6315 31.2681V37.2985C99.6315 41.8848 100.794 45.5281 103.118 48.2293C105.443 50.9305 108.834 52.2812 113.295 52.2812C117.755 52.2812 121.147 50.9305 123.472 48.2293C125.859 45.5281 127.052 41.8848 127.052 37.2996V31.2691C127.052 26.6828 125.859 23.0396 123.472 20.3384C121.147 17.6371 117.755 16.2865 113.295 16.2865Z" fill="white"/>
              <path d="M56.3025 1.86841H82.1213L58.8468 28.5356L82.5923 66.6991H57.9994L44.5244 42.9526L33.2173 52.1875V66.6981H12.3913V1.86841H33.2173V29.5722L56.3025 1.86841ZM272.739 80.3062H328.805V95.8533H293.564V104.804H323.717V119.692H293.564V129.587H329.465V145.135H272.739V80.3062ZM243.432 145.136L216.201 113.663V145.136H197.071V80.3062H215.259L242.49 112.25V80.3062H261.618V145.136H243.432ZM169.998 145.136L167.265 135.995H144.555L141.823 145.136H120.527L144.179 80.3062H168.396L192.047 145.136H169.998ZM148.89 121.484H162.931L156.146 98.3976H155.769L148.89 121.484Z" fill="white"/>
              <path d="M66.5356 80.3062H87.3595V128.551H120.623V145.136H66.5356V80.3062Z" fill="white"/>
            </g>
            <defs>
              <clipPath id="clip0_1_4377">
                <rect width="395.1" height="144.523" fill="white" transform="translate(0.449951 0.738281)"/>
              </clipPath>
            </defs>
          </svg>
        </div>

        {/* Navigation Menu */}
        <div className="flex justify-center items-center gap-6 flex-wrap opacity-[0.9755]">
          <Link to="/" className="text-white font-inter text-base font-semibold leading-6">
            Home
          </Link>
          <Link to="/shop" className="text-white font-inter text-base font-semibold leading-6">
            Shop
          </Link>
          <Link to="/contact" className="text-white font-inter text-base font-semibold leading-6">
            Contact
          </Link>
          <Link to="/faq" className="text-white font-inter text-base font-semibold leading-6">
            FAQ
          </Link>
        </div>
      </div>
    </footer>
  );
}
