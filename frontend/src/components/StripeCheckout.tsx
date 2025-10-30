import { useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';

interface StripeCheckoutProps {
  sessionId: string;
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '');

export default function StripeCheckout({ sessionId, onSuccess, onError }: StripeCheckoutProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const redirectToCheckout = async () => {
      try {
        const stripe = await stripePromise;
        
        if (!stripe) {
          throw new Error('Stripe failed to load');
        }

        const { error } = await stripe.redirectToCheckout({
          sessionId,
        });

        if (error) {
          setError(error.message || 'Erreur lors du paiement');
          onError?.(error.message || 'Erreur lors du paiement');
        }
      } catch (err: any) {
        setError(err.message || 'Erreur lors du chargement de Stripe');
        onError?.(err.message || 'Erreur lors du chargement de Stripe');
      } finally {
        setIsLoading(false);
      }
    };

    if (sessionId) {
      redirectToCheckout();
    }
  }, [sessionId, onSuccess, onError]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-gray-600">Redirection vers le paiement...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-8">
        <div className="text-red-600 mb-4">{error}</div>
        <button
          onClick={() => window.location.reload()}
          className="btn btn-primary"
        >
          Réessayer
        </button>
      </div>
    );
  }

  return null;
}


