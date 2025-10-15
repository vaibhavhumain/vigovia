import React from "react";

const FooterSection = ({ trip }) => (
  <div className="flex justify-between items-start text-xs text-gray-600 mt-8 border-t pt-4">
    <div>
      <p className="font-semibold">Vigovia Tech Pvt. Ltd.</p>
      <p>Registered Office: No. 108, Conclave Hills, Linas Business Park</p>
      <p>Karnataka, India</p>
    </div>
    <div className="text-right">
      <p>Phone: +91-9406811313</p>
      <p>Email: info@vigovia.com</p>
      <p>Web: www.vigovia.com</p>
    </div>
  </div>
);

export default FooterSection;
    