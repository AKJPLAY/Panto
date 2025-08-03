import Image from "next/image";

export default function Footer() {
  return (
    <footer className="main-footer bg-[#F7F7F7] text-black text-sm">
      <div className="max-w-7xl block mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold mb-4">Panto</h2>
            <p className="leading-relaxed">
              The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[#F6973F] font-semibold mb-3">Services</h3>
            <ul className="space-y-2">
              <li><a href="#">Email Marketing</a></li>
              <li><a href="#">Campaigns</a></li>
              <li><a href="#">Branding</a></li>
            </ul>
          </div>

          {/* Furniture */}
          <div>
            <h3 className="text-[#F6973F] font-semibold mb-3">Furniture</h3>
            <ul className="space-y-2">
              <li><a href="#">Beds</a></li>
              <li><a href="#">Chair</a></li>
              <li><a href="#">All</a></li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-[#F6973F] font-semibold mb-3">Follow Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <span className="icon-container">
                  <Image src="/assets/facebook-icon.svg" alt="Facebook" width={24} height={24} />
                </span>
                <a href="#">Facebook</a>
              </li>
              <li className="flex items-center space-x-2">
                <span className="icon-container">
                  <Image src="/assets/twitter-icon.svg" alt="Twitter" width={24} height={24} />
                </span>
                <a href="#">Twitter</a>
              </li>
              <li className="flex items-center space-x-2">
                <span className="icon-container">
                  <Image src="/assets/instagram-icon.svg" alt="Instagram" width={24} height={24} />
                </span>
                <a href="#">Instagram</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center border-t border-gray-300 pt-6 text-sm">
          <p className="mb-2 md:mb-0">Copyright &copy; {new Date().getFullYear()}</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:underline">Terms & Conditions</a>
            <a href="#" className="hover:underline">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
