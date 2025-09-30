// Union Golf Carts - Professional Dealership Background Images  
// 10 professional Union Golf Carts dealership showroom images for dynamic backgrounds

import image1 from "@assets/a-photograph-captures-a-smiling-young-wo_24PblDhSS2CKD8fNtVC-ZQ_LEGv9tkgQrynA_8Wyx8M4Q_1759262111572.png";
import image2 from "@assets/a-photograph-showcases-a-smiling-young-w_QXhI0SlsSI2G7YLZU-pIRw_gWWphkGKShCQDIF2G6xUzQ_1759262111572.png";
import image3 from "@assets/a-photograph-captures-a-smiling-young-wo_DbECQ_B9SbqkMzwF9FRiTQ_gWWphkGKShCQDIF2G6xUzQ_1759262111572.png";
import image4 from "@assets/a-photograph-captures-a-smiling-young-wo_8QV-hueyQouiUOhrYnaCGw_gWWphkGKShCQDIF2G6xUzQ_1759262111572.png";
import image5 from "@assets/a-photograph-captures-a-smiling-young-wo__UBWdRGNSZKv2ONaKRXk_A_gWWphkGKShCQDIF2G6xUzQ_1759262111573.png";
import image6 from "@assets/a-photograph-showcases-a-smiling-young-w_rrxMPuJNTKWlEk2VU6I7AQ_-cDAg1x1R9qlPh0yjUiq6w_1759262111573.png";
import image7 from "@assets/a-photograph-captures-a-smiling-young-wo_rIhm6H_DQl20quoh-53_fA_-cDAg1x1R9qlPh0yjUiq6w_1759262111573.png";
import image8 from "@assets/a-photograph-captures-a-smiling-young-wo_DCNBsCM0TeivTzTmuDrtNQ_-cDAg1x1R9qlPh0yjUiq6w_1759262111574.png";
import image9 from "@assets/a-photograph-depicts-a-smiling-young-wom_UMJ4hPqKSqayihJndxi4sA_LEGv9tkgQrynA_8Wyx8M4Q_1759262111574.png";
import image10 from "@assets/a-photograph-depicts-a-smiling-young-wom_TglW64vZTcG_rwZLKTP-LA_LEGv9tkgQrynA_8Wyx8M4Q_1759262111574.png";

export const backgroundImages = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
  image9,
  image10,
];

// Page-specific background image assignments for consistency
export const pageBackgrounds = {
  home: image1,           // Union Golf Carts main dealership for homepage
  inventory: image2,      // Union Golf Carts showroom display
  rentals: image3,        // Union Golf Carts service-focused view
  services: image4,       // Union Golf Carts professional service area
  about: image5,          // Union Golf Carts welcoming interior
  contact: image6,        // Union Golf Carts customer service area
  showroom: image7,       // Union Golf Carts premium showroom
  denago: image8,         // Union Golf Carts service area for Denago vehicles
  evolution: image9,      // Union Golf Carts interior for Evolution vehicles
  financing: image10,     // Union Golf Carts financing area
  vehicle: image3,        // Union Golf Carts individual vehicle display
  vehicleDetail: image2,  // Union Golf Carts premium vehicle showcase
  counties: image4,       // Union Golf Carts for county pages
  locations: image5,      // Union Golf Carts for location pages
  default: image1,        // Union Golf Carts main dealership as fallback
};

// Function to get background image for a specific page
export const getPageBackground = (pageName: string): string => {
  // For location pages, use consistent random backgrounds
  if (pageName.startsWith('location-')) {
    return getConsistentRandomBackground(pageName);
  }
  // For vehicle pages, use consistent random backgrounds  
  if (pageName.startsWith('vehicle-') || pageName.includes('denago-') || pageName.includes('evolution-')) {
    return getConsistentRandomBackground(pageName);
  }
  return pageBackgrounds[pageName as keyof typeof pageBackgrounds] || pageBackgrounds.default;
};

// Function to get a random background image
export const getRandomBackground = (): string => {
  const randomIndex = Math.floor(Math.random() * backgroundImages.length);
  return backgroundImages[randomIndex];
};

// Function to get a consistent random background based on page identifier 
// This ensures the same location gets the same background across visits
export const getConsistentRandomBackground = (pageId: string): string => {
  // Simple hash function to convert string to number
  let hash = 0;
  for (let i = 0; i < pageId.length; i++) {
    const char = pageId.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  const index = Math.abs(hash) % backgroundImages.length;
  return backgroundImages[index];
};

// Function to get hero background style with overlay for readability
export const getHeroBackgroundStyle = (pageName: string) => {
  const backgroundImage = getPageBackground(pageName);
  return {
    backgroundImage: `linear-gradient(rgba(14, 46, 85, 0.75), rgba(14, 46, 85, 0.75)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
};

// Function to get lighter background style for content sections
export const getLightBackgroundStyle = (pageName: string) => {
  const backgroundImage = getPageBackground(pageName);
  return {
    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
};
