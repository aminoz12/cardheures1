import { useState } from 'react';
import { useRouter } from 'next/router';
import { api } from '../lib/api';

interface BookingFormProps {
  garageId: string;
  serviceId: string;
  serviceName: string;
  servicePrice: number;
  onClose: () => void;
}

export default function BookingForm({ garageId, serviceId, serviceName, servicePrice, onClose }: BookingFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    notes: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Create reservation
      const reservationResponse = await api.post('/reservations', {
        garageId,
        serviceId,
        date: new Date(`${formData.date}T${formData.time}`).toISOString(),
        notes: formData.notes,
      });

      const reservation = reservationResponse.data;

      // Create payment session
      const paymentResponse = await api.post('/payments/create-checkout-session', {
        reservationId: reservation.id,
      });

      // Redirect to Stripe checkout
      window.location.href = paymentResponse.data.url;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la réservation');
    } finally {
      setIsLoading(false);
    }
  };

  // Get tomorrow's date as minimum date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Réserver un service</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-gray-900">{serviceName}</h3>
            <p className="text-2xl font-bold text-primary-600">{servicePrice}€</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <input
                id="date"
                name="date"
                type="date"
                required
                min={minDate}
                value={formData.date}
                onChange={handleChange}
                className="input"
              />
            </div>

            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
                Heure
              </label>
              <input
                id="time"
                name="time"
                type="time"
                required
                value={formData.time}
                onChange={handleChange}
                className="input"
              />
            </div>

            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                Notes (optionnel)
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                value={formData.notes}
                onChange={handleChange}
                className="input"
                placeholder="Informations supplémentaires..."
              />
            </div>

            <div className="flex space-x-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="btn btn-secondary flex-1"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary flex-1"
              >
                {isLoading ? 'Réservation...' : 'Confirmer et payer'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}


