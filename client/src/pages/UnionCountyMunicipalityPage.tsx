import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, ShoppingCart, Wrench, Calendar } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import { Municipality } from "@/data/unionCountyLocations";

interface UnionCountyMunicipalityPageProps {
  location: Municipality;
}

export default function UnionCountyMunicipalityPage({ location }: UnionCountyMunicipalityPageProps) {
  const { name, type, description, nearbyTowns, coordinates } = location;

  return (
    <div className="min-h-screen">
      <SEOHead 
        title={`Golf Carts for Sale and Rentals in ${name}, NJ | Union Golf Carts`}
        description={`Buy, rent, or service golf carts in ${name}, New Jersey. Serving Union County with premium electric and street-legal golf carts.`}
        keywords={`golf carts ${name} NJ, golf cart sales ${name}, golf cart rentals ${name}, Union County golf carts, ${name} golf cart dealer`}
        canonicalUrl={`https://uniongolfcarts.com${location.url}`}
      />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-blue-100 mb-3">
            <Link href="/union-county-new-jersey">
              <a className="hover:text-white" data-testid="link-breadcrumb-county">Union County</a>
            </Link>
            <span>/</span>
            <span>{name}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="heading-main">
            Golf Carts in {name}, Union County, New Jersey
          </h1>
          <p className="text-xl md:text-2xl">
            Premium Golf Cart Sales, Rentals & Service
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introduction */}
        <div className="prose max-w-none mb-12">
          <h2 className="text-3xl font-bold mb-4" data-testid="heading-about">
            Golf Carts in {name}, NJ
          </h2>
          <p className="text-lg text-gray-700 mb-4">
            {description || `${name} is a ${type.toLowerCase()} in Union County, New Jersey.`}
          </p>
          <p className="text-lg text-gray-700">
            Union Golf Carts proudly serves {name} residents and businesses with top-quality electric golf carts, 
            street-legal models, and utility vehicles. Whether you need a golf cart for your neighborhood, 
            business campus, or special event, we have the perfect solution.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <ShoppingCart className="h-5 w-5 text-blue-600" />
                Sales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                New and pre-owned golf carts available for purchase. Competitive pricing for {name} residents.
              </p>
              <Link href="/inventory">
                <a className="text-blue-600 hover:text-blue-800 font-medium text-sm mt-2 inline-block" data-testid="link-sales">
                  View Inventory →
                </a>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5 text-blue-600" />
                Rentals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Flexible golf cart rental options for events, temporary needs, and special occasions in {name}.
              </p>
              <Link href="/rentals">
                <a className="text-blue-600 hover:text-blue-800 font-medium text-sm mt-2 inline-block" data-testid="link-rentals">
                  Rental Info →
                </a>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Wrench className="h-5 w-5 text-blue-600" />
                Service
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Professional maintenance and repair for all golf cart makes and models serving {name}.
              </p>
              <Link href="/services">
                <a className="text-blue-600 hover:text-blue-800 font-medium text-sm mt-2 inline-block" data-testid="link-services">
                  Service Details →
                </a>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Phone className="h-5 w-5 text-blue-600" />
                Contact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Get in touch with our team for personalized assistance with your golf cart needs.
              </p>
              <Link href="/contact">
                <a className="text-blue-600 hover:text-blue-800 font-medium text-sm mt-2 inline-block" data-testid="link-contact">
                  Contact Us →
                </a>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Why Choose Us */}
        <div className="bg-gray-50 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6" data-testid="heading-why-choose">
            Why Choose Union Golf Carts in {name}?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">Premium Quality Brands</h3>
              <p className="text-gray-600">
                We carry top manufacturers including Evolution and Denago, known for reliability and performance.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Local Expertise</h3>
              <p className="text-gray-600">
                Our team understands the unique needs of {name} and Union County communities.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Full-Service Support</h3>
              <p className="text-gray-600">
                From initial purchase to ongoing maintenance, we're here to support you every step of the way.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Competitive Pricing</h3>
              <p className="text-gray-600">
                Get the best value with our competitive prices and flexible financing options.
              </p>
            </div>
          </div>
        </div>

        {/* Nearby Towns */}
        {nearbyTowns && nearbyTowns.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4" data-testid="heading-nearby">
              Golf Carts in Nearby Towns
            </h2>
            <p className="text-gray-700 mb-4">
              We also serve these nearby communities in Union County:
            </p>
            <div className="flex flex-wrap gap-2">
              {nearbyTowns.map((town) => (
                <span 
                  key={town}
                  className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                  data-testid={`tag-nearby-${town.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {town}
                </span>
              ))}
            </div>
            <Link href="/union-county-new-jersey">
              <a className="text-blue-600 hover:text-blue-800 font-medium mt-4 inline-block" data-testid="link-all-towns">
                View All Union County Towns →
              </a>
            </Link>
          </div>
        )}

        {/* Call to Action */}
        <div className="bg-blue-600 text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4" data-testid="heading-cta">
            Get Your Golf Cart in {name} Today
          </h2>
          <p className="text-xl mb-6">
            Call Union Golf Carts for sales, rentals, and service in {name} and throughout Union County, New Jersey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <a 
                className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                data-testid="button-contact"
              >
                Contact Us Today
              </a>
            </Link>
            <Link href="/inventory">
              <a 
                className="inline-block bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors border-2 border-white"
                data-testid="button-inventory"
              >
                Browse Inventory
              </a>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
