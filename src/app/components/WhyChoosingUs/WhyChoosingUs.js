import { ArrowRight } from 'lucide-react';

export default function WhyChoosingUs() {
  return (
    <section className="bg-white text-black py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Section Title */}
          <div className="flex">
            <h2 className="text-3xl font-bold leading-tight">
              Why <br /> Choosing Us
            </h2>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-lg font-semibold text-[#E58411] mb-2">Luxury facilities</h3>
            <p className="text-sm mb-4">
              The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities.
            </p>
            <a href="#" className="flex items-center text-sm font-medium text-[#E58411] group">
              More Info
              <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={16} />
            </a>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-lg font-semibold text-[#E58411] mb-2">Affordable Price</h3>
            <p className="text-sm mb-4">
              You can get a workspace of the highest quality at an affordable price and still enjoy the facilities that are only here.
            </p>
            <a href="#" className="flex items-center text-sm font-medium text-[#E58411] group">
              More Info
              <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={16} />
            </a>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-lg font-semibold text-[#E58411] mb-2">Many Choices</h3>
            <p className="text-sm mb-4">
              We provide many unique workspace choices so that you can choose the workspace to your liking.
            </p>
            <a href="#" className="flex items-center text-sm font-medium text-[#E58411] group">
              More Info
              <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
