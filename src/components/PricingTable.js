import { useState } from 'react';

export default function PricingTable() {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const plans = [
    {
      name: 'Basic',
      price: '₹499',
      features: ['Access to New Arrivals', 'Monthly Discounts'],
      highlighted: false,
    },
    {
      name: 'Premium',
      price: '₹1,299',
      features: ['Exclusive Collections', 'Early Sale Access', 'Free Shipping'],
      highlighted: true,
    },
    {
      name: 'VIP',
      price: '₹2,999',
      features: ['Personal Stylist', 'Unlimited Returns', 'Priority Support'],
      highlighted: false,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-8">
      {/* Gradient Header */}
      <div className="bg-gradient-to-r from-blue-500 via-pink-500 to-purple-600 text-white rounded-2xl p-6 md:p-8 text-center mb-10 shadow-lg border border-blue-400">
        <h2 className="text-2xl md:text-3xl font-bold">Choose Your Membership Plan</h2>
        <p className="text-blue-100 mt-2 text-sm md:text-base opacity-90">
          Pick the perfect plan to upgrade your wardrobe experience
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl p-6 md:p-8 shadow-lg border transition-all duration-300 hover:scale-105 hover:shadow-xl ${
              plan.highlighted
                ? 'bg-gradient-to-br from-blue-600 to-purple-700 text-white border-none'
                : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
            }`}
          >
            {/* Plan Name */}
            <h3
              className={`text-xl font-bold ${
                plan.highlighted ? 'text-white' : 'text-gray-900 dark:text-white'
              }`}
            >
              {plan.name}
            </h3>

            {/* Price */}
            <p
              className={`text-3xl font-extrabold mt-2 ${
                plan.highlighted ? 'text-white' : 'text-gray-900 dark:text-gray-100'
              }`}
            >
              {plan.price}
            </p>

            {/* Features */}
            <ul className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className={`flex items-center gap-2 text-sm md:text-base ${
                    plan.highlighted ? 'text-gray-100' : 'text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <span className="text-green-400">✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <button
              onClick={() => setSelectedPlan(plan.name)}
              className={`mt-8 w-full py-3 px-5 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                plan.highlighted
                  ? 'bg-white text-blue-600 hover:bg-gray-100 focus:ring-white'
                  : 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500'
              }`}
              aria-label={`Select ${plan.name} plan`}
            >
              Choose Plan
            </button>

            {/* Badge for Premium Plan */}
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-white text-blue-600 text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  MOST POPULAR
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Confirmation Message */}
      {selectedPlan && (
        <div
          className="mt-10 p-4 bg-green-600 dark:bg-green-700 text-white rounded-lg text-center shadow-md animate-in fade-in slide-in-from-top duration-500"
          role="alert"
        >
          You selected the{' '}
          <strong className="font-semibold">{selectedPlan}</strong> plan. Thank you for joining Trendy Threads!
        </div>
      )}
    </div>
  );
}
