export interface Municipality {
  name: string;
  type: 'Town' | 'City' | 'Village' | 'Township' | 'Borough';
  slug: string;
  url: string;
  population: number;
  coordinates: {
    lat: number;
    lng: number;
  };
  description?: string;
  nearbyTowns?: string[];
}

export const UNION_COUNTY_LOCATIONS: Municipality[] = [
  { 
    name: 'Berkeley Heights', 
    type: 'Township', 
    slug: 'berkeley-heights', 
    url: '/union-county/berkeley-heights', 
    population: 13183, 
    coordinates: { lat: 40.6784, lng: -74.4271 },
    description: 'Berkeley Heights is a scenic township in Union County known for its excellent schools and family-friendly atmosphere.',
    nearbyTowns: ['New Providence', 'Summit', 'Springfield', 'Mountainside']
  },
  { 
    name: 'Clark', 
    type: 'Township', 
    slug: 'clark', 
    url: '/union-county/clark', 
    population: 16198, 
    coordinates: { lat: 40.6418, lng: -74.3096 },
    description: 'Clark is a welcoming township in Union County offering suburban living with convenient access to major highways.',
    nearbyTowns: ['Rahway', 'Cranford', 'Westfield', 'Linden']
  },
  { 
    name: 'Cranford', 
    type: 'Township', 
    slug: 'cranford', 
    url: '/union-county/cranford', 
    population: 24291, 
    coordinates: { lat: 40.6584, lng: -74.2999 },
    description: 'Cranford is a charming township in Union County with a vibrant downtown and strong community spirit.',
    nearbyTowns: ['Westfield', 'Clark', 'Garwood', 'Kenilworth']
  },
  { 
    name: 'Elizabeth', 
    type: 'City', 
    slug: 'elizabeth', 
    url: '/union-county/elizabeth', 
    population: 137298, 
    coordinates: { lat: 40.6640, lng: -74.2107 },
    description: 'Elizabeth is Union County\'s largest city, offering diverse neighborhoods and rich cultural heritage.',
    nearbyTowns: ['Linden', 'Roselle', 'Hillside', 'Union Township', 'Elizabethport']
  },
  { 
    name: 'Elizabethport', 
    type: 'Village', 
    slug: 'elizabethport', 
    url: '/union-county/elizabethport', 
    population: 12000, 
    coordinates: { lat: 40.6548, lng: -74.1993 },
    description: 'Elizabethport is a historic neighborhood within Elizabeth, featuring waterfront access and a rich maritime history.',
    nearbyTowns: ['Elizabeth', 'Linden']
  },
  { 
    name: 'Fanwood', 
    type: 'Borough', 
    slug: 'fanwood', 
    url: '/union-county/fanwood', 
    population: 7774, 
    coordinates: { lat: 40.6409, lng: -74.3832 },
    description: 'Fanwood is a small, tight-knit borough in Union County known for its charming downtown and community events.',
    nearbyTowns: ['Scotch Plains', 'Plainfield', 'Westfield']
  },
  { 
    name: 'Garwood', 
    type: 'Borough', 
    slug: 'garwood', 
    url: '/union-county/garwood', 
    population: 4341, 
    coordinates: { lat: 40.6518, lng: -74.3224 },
    description: 'Garwood is a compact borough in Union County offering a friendly neighborhood atmosphere.',
    nearbyTowns: ['Westfield', 'Cranford', 'Roselle Park']
  },
  { 
    name: 'Hillside', 
    type: 'Township', 
    slug: 'hillside', 
    url: '/union-county/hillside', 
    population: 22136, 
    coordinates: { lat: 40.7001, lng: -74.2301 },
    description: 'Hillside is a diverse township in Union County with easy access to Newark and New York City.',
    nearbyTowns: ['Elizabeth', 'Union Township', 'Newark']
  },
  { 
    name: 'Kenilworth', 
    type: 'Borough', 
    slug: 'kenilworth', 
    url: '/union-county/kenilworth', 
    population: 8219, 
    coordinates: { lat: 40.6765, lng: -74.2910 },
    description: 'Kenilworth is a small borough in Union County featuring residential neighborhoods and local businesses.',
    nearbyTowns: ['Cranford', 'Roselle Park', 'Union Township']
  },
  { 
    name: 'Linden', 
    type: 'City', 
    slug: 'linden', 
    url: '/union-county/linden', 
    population: 43738, 
    coordinates: { lat: 40.6221, lng: -74.2446 },
    description: 'Linden is a diverse city in Union County with a strong industrial base and growing residential areas.',
    nearbyTowns: ['Elizabeth', 'Roselle', 'Rahway', 'Clark']
  },
  { 
    name: 'Mountainside', 
    type: 'Borough', 
    slug: 'mountainside', 
    url: '/union-county/mountainside', 
    population: 6685, 
    coordinates: { lat: 40.6762, lng: -74.3632 },
    description: 'Mountainside is a scenic borough in Union County nestled against the Watchung Reservation.',
    nearbyTowns: ['Springfield', 'Berkeley Heights', 'Westfield']
  },
  { 
    name: 'New Providence', 
    type: 'Borough', 
    slug: 'new-providence', 
    url: '/union-county/new-providence', 
    population: 13382, 
    coordinates: { lat: 40.6973, lng: -74.4010 },
    description: 'New Providence is a charming borough in Union County with excellent schools and a walkable downtown.',
    nearbyTowns: ['Berkeley Heights', 'Summit', 'Springfield']
  },
  { 
    name: 'Plainfield', 
    type: 'City', 
    slug: 'plainfield', 
    url: '/union-county/plainfield', 
    population: 54586, 
    coordinates: { lat: 40.6337, lng: -74.4074 },
    description: 'Plainfield is a vibrant city in Union County known for its diverse community and cultural attractions.',
    nearbyTowns: ['Scotch Plains', 'Fanwood', 'South Plainfield']
  },
  { 
    name: 'Rahway', 
    type: 'City', 
    slug: 'rahway', 
    url: '/union-county/rahway', 
    population: 29974, 
    coordinates: { lat: 40.6081, lng: -74.2777 },
    description: 'Rahway is a historic city in Union County featuring a revitalized downtown arts district.',
    nearbyTowns: ['Clark', 'Linden', 'Roselle']
  },
  { 
    name: 'Roselle', 
    type: 'Borough', 
    slug: 'roselle', 
    url: '/union-county/roselle', 
    population: 22695, 
    coordinates: { lat: 40.6518, lng: -74.2610 },
    description: 'Roselle is a friendly borough in Union County with a strong sense of community.',
    nearbyTowns: ['Roselle Park', 'Linden', 'Elizabeth', 'Union Township']
  },
  { 
    name: 'Roselle Park', 
    type: 'Borough', 
    slug: 'roselle-park', 
    url: '/union-county/roselle-park', 
    population: 13574, 
    coordinates: { lat: 40.6651, lng: -74.2660 },
    description: 'Roselle Park is a welcoming borough in Union County known for its tree-lined streets and parks.',
    nearbyTowns: ['Roselle', 'Cranford', 'Kenilworth', 'Union Township']
  },
  { 
    name: 'Scotch Plains', 
    type: 'Township', 
    slug: 'scotch-plains', 
    url: '/union-county/scotch-plains', 
    population: 24853, 
    coordinates: { lat: 40.6390, lng: -74.3660 },
    description: 'Scotch Plains is a spacious township in Union County offering suburban living with excellent amenities.',
    nearbyTowns: ['Fanwood', 'Westfield', 'Plainfield']
  },
  { 
    name: 'Springfield', 
    type: 'Township', 
    slug: 'springfield', 
    url: '/union-county/springfield', 
    population: 17552, 
    coordinates: { lat: 40.7007, lng: -74.3196 },
    description: 'Springfield is a well-established township in Union County with great schools and shopping centers.',
    nearbyTowns: ['Mountainside', 'New Providence', 'Union Township', 'Kenilworth']
  },
  { 
    name: 'Summit', 
    type: 'City', 
    slug: 'summit', 
    url: '/union-county/summit', 
    population: 22719, 
    coordinates: { lat: 40.7151, lng: -74.3649 },
    description: 'Summit is an affluent city in Union County known for its downtown shopping district and train station.',
    nearbyTowns: ['New Providence', 'Berkeley Heights', 'Springfield']
  },
  { 
    name: 'Union Township', 
    type: 'Township', 
    slug: 'union-township', 
    url: '/union-county/union-township', 
    population: 59807, 
    coordinates: { lat: 40.6976, lng: -74.2632 },
    description: 'Union Township is a diverse township in Union County offering shopping, dining, and recreation.',
    nearbyTowns: ['Springfield', 'Hillside', 'Elizabeth', 'Roselle Park', 'Vauxhall']
  },
  { 
    name: 'Union', 
    type: 'Township', 
    slug: 'union', 
    url: '/union-county/union', 
    population: 59807, 
    coordinates: { lat: 40.6976, lng: -74.2632 },
    description: 'Union is a vibrant community in Union County with diverse neighborhoods and excellent amenities.',
    nearbyTowns: ['Springfield', 'Hillside', 'Elizabeth', 'Vauxhall']
  },
  { 
    name: 'Vauxhall', 
    type: 'Village', 
    slug: 'vauxhall', 
    url: '/union-county/vauxhall', 
    population: 7034, 
    coordinates: { lat: 40.7143, lng: -74.2849 },
    description: 'Vauxhall is a neighborhood within Union Township known for its residential character and local businesses.',
    nearbyTowns: ['Union Township', 'Union', 'Hillside']
  },
  { 
    name: 'Westfield', 
    type: 'Town', 
    slug: 'westfield', 
    url: '/union-county/westfield', 
    population: 30316, 
    coordinates: { lat: 40.6590, lng: -74.3474 },
    description: 'Westfield is a premier town in Union County featuring an upscale downtown shopping district and top-rated schools.',
    nearbyTowns: ['Scotch Plains', 'Cranford', 'Garwood', 'Mountainside', 'Fanwood']
  },
  { 
    name: 'Winfield', 
    type: 'Township', 
    slug: 'winfield', 
    url: '/union-county/winfield', 
    population: 1471, 
    coordinates: { lat: 40.6457, lng: -74.2779 },
    description: 'Winfield is one of the smallest townships in Union County, offering a quiet residential atmosphere.',
    nearbyTowns: ['Clark', 'Linden']
  }
];

// Export flattened list
export const UNION_COUNTY_LOCATIONS_LIST = UNION_COUNTY_LOCATIONS;

// Helper function to get location by slug
export const getUnionCountyLocationBySlug = (slug: string): Municipality | undefined => {
  return UNION_COUNTY_LOCATIONS_LIST.find(location => location.slug === slug);
};
