import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTwitter,
  faLinkedin,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 py-8 mt-16">
     
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
      
        <div className="space-y-2">
          <h1 className="text-xl font-bold">CS — Ticket System</h1>
          <p className="text-sm leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s.
          </p>
        </div>

       
        <div className="space-y-2">
          <h1 className="text-xl font-bold">Company</h1>
          <p className="mt-1 text-sm hover:text-white cursor-pointer">About Us</p>
          <p className="mt-1 text-sm hover:text-white cursor-pointer">Our Mission</p>
          <p className="mt-1 text-sm hover:text-white cursor-pointer">Contact Sales</p>
        </div>

      
        <div className="space-y-2">
          <h1 className="text-xl font-bold">Services</h1>
          <p className="mt-1 text-sm hover:text-white cursor-pointer">Products & Services</p>
          <p className="mt-1 text-sm hover:text-white cursor-pointer">Customer Stories</p>
          <p className="mt-1 text-sm hover:text-white cursor-pointer">Download Apps</p>
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold">Information</h1>
          <p className="mt-1 text-sm hover:text-white cursor-pointer">Privacy Policy</p>
          <p className="mt-1 text-sm hover:text-white cursor-pointer">Terms & Conditions</p>
          <p className="mt-1 text-sm hover:text-white cursor-pointer">Join Us</p>
        </div>

    
        <div className="space-y-2">
          <h1 className="text-xl font-bold">Social Links</h1>
          <div className="flex items-center gap-2 mt-2">
            <FontAwesomeIcon icon={faTwitter} className="text-lg" />
            <p className="text-sm truncate">@CS — Ticket System</p>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <FontAwesomeIcon icon={faLinkedin} className="text-lg" />
            <p className="text-sm truncate">@CS — Ticket System</p>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <FontAwesomeIcon icon={faFacebook} className="text-lg" />
            <p className="text-sm truncate">@CS — Ticket System</p>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <FontAwesomeIcon icon={faEnvelope} className="text-lg" />
            <p className="text-sm truncate">support@cst.com</p>
          </div>
        </div>
      </div>

 
      <div className="border-t border-gray-600 mt-8">
        <p className="text-center text-sm sm:text-base mt-6">
          © 2025 CS — Ticket System. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
