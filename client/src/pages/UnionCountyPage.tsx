import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import { UNION_COUNTY_LOCATIONS } from "@/data/unionCountyLocations";

export default function UnionCountyPage() {
  return (
    <div className="min-h-screen">
      <SEOHead 
        title="Golf Carts for Sale and Rentals in Union County, New Jersey | Union Golf Carts"
        description="Explore golf carts for sale, rentals, and service in Union County, New Jersey. Serving Elizabeth, Linden, Plainfield, Union Township, and all nearby towns."
        keywords="golf carts Union County NJ, golf cart sales Union County, golf cart rentals New Jersey, Elizabeth golf carts, Westfield golf carts, Summit golf carts"
        canonicalUrl="https://uniongolfcarts.com/union-county-new-jersey"
      />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="heading-main">
            Golf Carts in Union County, New Jersey
          </h1>
          <p className="text-xl md:text-2xl mb-6">
            Premium Electric Golf Carts for Every Community
          </p>
          <p className="text-lg max-w-3xl">
            Union Golf Carts proudly serves all of Union County with top-quality golf carts for sale, rent, and service. 
            From Elizabeth to Westfield, Summit to Linden, we're your trusted local golf cart dealer.
          </p>
        </div>
      </div>

      {/* Introduction Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose max-w-none mb-12">
          <h2 className="text-3xl font-bold mb-4" data-testid="heading-about">About Union County Golf Cart Service</h2>
          <p className="text-lg text-gray-700 mb-4">
            Union County, New Jersey is home to vibrant communities, beautiful parks, and active neighborhoods. 
            Whether you're looking for a golf cart for your residential community, business campus, or recreational use, 
            Union Golf Carts has the perfect solution.
          </p>
          <p className="text-lg text-gray-700">
            We offer premium electric and street-legal golf carts from leading manufacturers like Evolution and Denago. 
            Our full-service dealership provides sales, rentals, parts, and professional maintenance throughout Union County.
          </p>
        </div>

        {/* Services Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-blue-600" />
                Sales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Browse our extensive inventory of new and pre-owned golf carts. We offer competitive pricing and financing options.
              </p>
              <Link href="/inventory">
                <a className="text-blue-600 hover:text-blue-800 font-medium mt-2 inline-block" data-testid="link-sales">
                  View Inventory →
                </a>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-blue-600" />
                Rentals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Need a golf cart for a special event or short-term use? We offer flexible rental options for all occasions.
              </p>
              <Link href="/rentals">
                <a className="text-blue-600 hover:text-blue-800 font-medium mt-2 inline-block" data-testid="link-rentals">
                  Rental Options →
                </a>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-blue-600" />
                Service
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Expert maintenance and repair services for all golf cart makes and models. Keep your cart running smoothly.
              </p>
              <Link href="/services">
                <a className="text-blue-600 hover:text-blue-800 font-medium mt-2 inline-block" data-testid="link-services">
                  Service Info →
                </a>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Municipalities Grid */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6" data-testid="heading-municipalities">
            Serving All Union County Municipalities
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Select your town to learn more about our golf cart services in your area:
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {UNION_COUNTY_LOCATIONS.map((location) => (
              <Link key={location.slug} href={location.url}>
                <a 
                  className="block p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
                  data-testid={`link-municipality-${location.slug}`}
                >
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900">{location.name}</div>
                      <div className="text-sm text-gray-500">{location.type}</div>
                    </div>
                  </div>
                </a>
              </Link>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4" data-testid="heading-cta">
            Ready to Get Your Golf Cart?
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            Call Union Golf Carts today for sales, rentals, and service throughout Union County, New Jersey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <a 
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                data-testid="button-contact"
              >
                Contact Us
              </a>
            </Link>
            <Link href="/inventory">
              <a 
                className="inline-block bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                data-testid="button-inventory"
              >
                View Inventory
              </a>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
