import React from "react";

const FooterBrandSection = () => {
  return (
    <div
      className="w-full border-t border-gray-300 mt-10 pt-4 pb-2"
      style={{ pageBreakInside: "avoid" }}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs sm:text-sm text-gray-800 leading-relaxed px-2 sm:px-6">
        
        {/* Left Side - Company Info */}
        <div className="space-y-1">
          <p className="font-semibold text-gray-900">
            Vigovia Tech Pvt. Ltd
          </p>
          <p>
            Registered Office: Hd-109 Cinnabar Hills, Links Business Park,&nbsp;
            <br className="sm:hidden" />
            Karnataka, India.
          </p>
        </div>

        {/* Middle - Contact Info */}
        <div className="space-y-1 mt-4 sm:mt-0">
          <p>
            <span className="font-semibold">Phone:</span>&nbsp;
            +91-9504061112
          </p>
          <p>
            <span className="font-semibold">Email ID:</span>&nbsp;
            <a
              href="mailto:Utkarsh@Vigovia.Com"
              className="text-[#4B3AE2] hover:underline"
            >
              Utkarsh@Vigovia.Com
            </a>
          </p>
          <p>
            <span className="font-semibold">CIN:</span>&nbsp;
            U79110KA2024PTC191890
          </p>
        </div>

        {/* Right Side - Logo */}
        <div className="mt-4 sm:mt-0 flex flex-col items-center sm:items-end">
          <img
            src="/vigovia_logo.jpg"
            alt="Vigovia Logo"
            className="w-24 mb-1"
          />
        </div>
      </div>
    </div>
  );
};

export default FooterBrandSection;
