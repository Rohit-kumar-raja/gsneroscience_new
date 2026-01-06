import { UserProfile } from '../types.ts';

declare var Razorpay: any;

export interface PaymentResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export const paymentService = {
  processRazorpayPayment: async (
    amount: number,
    user: UserProfile,
    description: string
  ): Promise<PaymentResponse | null> => {
    return new Promise((resolve, reject) => {
      const options = {
        key: 'rzp_test_RtU7ZqO2lizS85', 
        amount: amount * 100,
        currency: 'INR',
        name: 'G.S Neuroscience',
        description: description,
        image: 'https://cdn-icons-png.flaticon.com/512/883/883356.png',
        handler: function (response: PaymentResponse) {
          resolve(response);
        },
        prefill: {
          name: user.name,
          email: user.email,
          contact: user.phone,
        },
        theme: {
          color: '#002B5B',
        },
        modal: {
          ondismiss: function() {
            resolve(null);
          }
        }
      };

      try {
        if (typeof Razorpay === 'undefined') {
          throw new Error("Razorpay SDK not loaded.");
        }
        const rzp = new Razorpay(options);
        rzp.open();
      } catch (error) {
        console.error("Payment failed:", error);
        reject(error);
      }
    });
  }
};