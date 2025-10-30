import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import Link from 'next/link';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

interface Reservation {
  id: string;
  date: string;
  status: string;
  garage: {
    id: string;
    name: string;
    address: string;
    city: string;
  };
  service: {
    id: string;
    name: string;
    price: number;
  };
}

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = async () => {
      try {
        const response = await api.get('/users/me');
        setUser(response.data);
      } catch (error) {
        router.push('/auth/login');
      }
    };

    checkAuth();
  }, [router]);

  const { data: reservations, isLoading } = useQuery({
    queryKey: ['reservations'],
    queryFn: async () => {
      const response = await api.get('/reservations');
      return response.data;
    },
    enabled: !!user,
  });

  const { data: unreadCount } = useQuery({
    queryKey: ['unread-count'],
    queryFn: async () => {
      const response = await api.get('/chat/unread-count');
      return response.data;
    },
    enabled: !!user,
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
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
              <h1 className="text-2xl font-bold text-gray-900">EspaceAuto</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/chat"
                className="relative text-gray-600 hover:text-gray-900"
              >
                Messages
                {unreadCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {unreadCount}
                  </span>
                )}
              </Link>
              <span className="text-gray-600">
                Bonjour, {user.firstName} {user.lastName}
              </span>
              <button
                onClick={handleLogout}
                className="text-gray-600 hover:text-gray-900"
              >
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Tableau de bord</h2>
          <p className="mt-2 text-gray-600">
            Gérez vos réservations et vos informations
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900">Réservations totales</h3>
            <p className="text-3xl font-bold text-primary-600">
              {reservations?.data?.length || 0}
            </p>
          </div>
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900">En attente</h3>
            <p className="text-3xl font-bold text-yellow-600">
              {reservations?.data?.filter((r: Reservation) => r.status === 'PENDING').length || 0}
            </p>
          </div>
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900">Confirmées</h3>
            <p className="text-3xl font-bold text-green-600">
              {reservations?.data?.filter((r: Reservation) => r.status === 'CONFIRMED').length || 0}
            </p>
          </div>
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900">Messages non lus</h3>
            <p className="text-3xl font-bold text-blue-600">
              {unreadCount || 0}
            </p>
          </div>
        </div>

        {/* Reservations List */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Mes réservations</h3>
          
          {isLoading && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Chargement...</p>
            </div>
          )}

          {reservations?.data?.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-600">Aucune réservation trouvée</p>
              <div className="mt-4 space-x-4">
                <a href="/" className="btn btn-primary">
                  Trouver un garage
                </a>
                <Link href="/chat" className="btn btn-secondary">
                  Voir les messages
                </Link>
              </div>
            </div>
          )}

          {reservations?.data?.length > 0 && (
            <div className="space-y-4">
              {reservations.data.map((reservation: Reservation) => (
                <div key={reservation.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {reservation.service.name}
                      </h4>
                      <p className="text-gray-600">{reservation.garage.name}</p>
                      <p className="text-sm text-gray-500">
                        {reservation.garage.address}, {reservation.garage.city}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(reservation.date).toLocaleDateString('fr-FR', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        reservation.status === 'CONFIRMED' 
                          ? 'bg-green-100 text-green-800'
                          : reservation.status === 'PENDING'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {reservation.status === 'CONFIRMED' ? 'Confirmée' :
                         reservation.status === 'PENDING' ? 'En attente' :
                         reservation.status}
                      </span>
                      <p className="text-lg font-semibold text-gray-900 mt-2">
                        {reservation.service.price}€
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
