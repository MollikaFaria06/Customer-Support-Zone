import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTwitter,
  faLinkedin,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 py-6 mt-16">
      <div className="flex gap-10 justify-around mb-8 mt-8 flex-wrap">
        
        <div className="max-w-xs">
          <h1 className="text-xl font-bold">CS — Ticket System</h1>
          <p className="mt-2 text-sm leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
        </div>

       
        <div>
          <h1 className="text-xl font-bold">Company</h1>
          <p className="mt-2">About Us</p>
          <p className="mt-2">Our Mission</p>
          <p className="mt-2">Contact Sales</p>
        </div>

    
        <div>
          <h1 className="text-xl font-bold">Services</h1>
          <p className="mt-2">Products & Services</p>
          <p className="mt-2">Customer Stories</p>
          <p className="mt-2">Download Apps</p>
        </div>

        <div>
          <h1 className="text-xl font-bold">Information</h1>
          <p className="mt-2">Privacy Policy</p>
          <p className="mt-2">Terms & Conditions</p>
          <p className="mt-2">Join Us</p>
        </div>

       
        <div>
          <h1 className="text-xl font-bold">Social Links</h1>
          <div className="flex items-center gap-2 mt-2">
            <FontAwesomeIcon icon={faTwitter} className=" text-lg" />
            <p>@CS — Ticket System</p>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <FontAwesomeIcon icon={faLinkedin} className=" text-lg" />
            <p>@CS — Ticket System</p>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <FontAwesomeIcon icon={faFacebook} className=" text-lg" />
            <p>@CS — Ticket System</p>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <FontAwesomeIcon icon={faEnvelope} className=" text-lg" />
            <p>support@cst.com</p>
          </div>
        </div>
      </div>

      
      <div className="border-t border-gray-600 mx-14">
        <p className="text-lg text-center mt-6">
          © 2025 CS — Ticket System. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
