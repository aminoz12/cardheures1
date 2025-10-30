import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import { useState } from 'react';
import BookingForm from '../../components/BookingForm';

interface Garage {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  services: Array<{
    id: string;
    name: string;
    description: string;
    price: number;
    duration: number;
  }>;
  averageRating: number;
  reviews: Array<{
    id: string;
    rating: number;
    comment: string;
    user: {
      firstName: string;
      lastName: string;
    };
    createdAt: string;
  }>;
}

export default function GarageDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const { data: garage, isLoading, error } = useQuery({
    queryKey: ['garage', id],
    queryFn: async () => {
      const response = await api.get(`/garages/${id}`);
      return response.data;
    },
    enabled: !!id,
  });

  const handleBookService = (serviceId: string) => {
    setSelectedService(serviceId);
    setShowBookingForm(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !garage) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Garage non trouvé</h2>
          <a href="/" className="btn btn-primary">
            Retour à l'accueil
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <a href="/" className="text-2xl font-bold text-gray-900">EspaceAuto</a>
            </div>
            <nav className="flex space-x-4">
              <a href="/auth/login" className="text-gray-600 hover:text-gray-900">
                Se connecter
              </a>
              <a href="/auth/register" className="btn btn-primary">
                S'inscrire
              </a>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Garage Info */}
        <div className="card mb-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {garage.name}
              </h1>
              <p className="text-gray-600 mb-2">
                {garage.address}, {garage.city}
              </p>
              {garage.description && (
                <p className="text-gray-700">{garage.description}</p>
              )}
            </div>
            {garage.averageRating > 0 && (
              <div className="text-right">
                <div className="flex items-center">
                  <span className="text-yellow-400 text-2xl">★</span>
                  <span className="ml-2 text-2xl font-bold">
                    {garage.averageRating.toFixed(1)}
                  </span>
                </div>
                <p className="text-sm text-gray-600">Note moyenne</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Contact</h3>
              <p className="text-gray-600">📞 {garage.phone}</p>
              <p className="text-gray-600">✉️ {garage.email}</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Adresse</h3>
              <p className="text-gray-600">{garage.address}</p>
              <p className="text-gray-600">{garage.city}</p>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Services disponibles</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {garage.services.map((service) => (
              <div key={service.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-gray-900">{service.name}</h3>
                  <span className="text-lg font-bold text-primary-600">
                    {service.price}€
                  </span>
                </div>
                {service.description && (
                  <p className="text-gray-600 text-sm mb-2">{service.description}</p>
                )}
                <p className="text-gray-500 text-sm mb-4">
                  Durée: {service.duration} minutes
                </p>
                <button
                  onClick={() => handleBookService(service.id)}
                  className="btn btn-primary w-full"
                >
                  Réserver
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        {garage.reviews.length > 0 && (
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Avis clients</h2>
            
            <div className="space-y-4">
              {garage.reviews.map((review) => (
                <div key={review.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium text-gray-900">
                        {review.user.firstName} {review.user.lastName}
                      </p>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={`text-sm ${
                              i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(review.createdAt).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  {review.comment && (
                    <p className="text-gray-700">{review.comment}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Booking Form Modal */}
        {showBookingForm && selectedService && (
          <BookingForm
            garageId={garage.id}
            serviceId={selectedService}
            serviceName={garage.services.find(s => s.id === selectedService)?.name || ''}
            servicePrice={garage.services.find(s => s.id === selectedService)?.price || 0}
            onClose={() => {
              setShowBookingForm(false);
              setSelectedService(null);
            }}
          />
        )}
      </div>
    </div>
  );
}
