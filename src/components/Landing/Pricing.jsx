import { CheckCircle } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "$9/mo",
      features: ["1 Project", "Basic Support", "Email Access"],
    },
    {
      name: "Pro",
      price: "$29/mo",
      features: ["10 Projects", "Priority Support", "Analytics Dashboard"],
      highlight: true, // highlight the popular plan
    },
    {
      name: "Enterprise",
      price: "$99/mo",
      features: ["Unlimited Projects", "Dedicated Support", "Advanced Security"],
    },
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Choose Your Plan</h2>
        <p className="text-gray-600 mb-12">
          Flexible pricing for teams of all sizes.
        </p>

        {/* Pricing Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl shadow-md p-8 flex flex-col ${
                plan.highlight
                  ? "bg-blue-600 text-white scale-105"
                  : "bg-white text-gray-900"
              }`}
            >
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-3xl font-bold mb-6">{plan.price}</p>

              {/* Features */}
              <ul className="space-y-3 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <CheckCircle
                      className={`w-5 h-5 ${
                        plan.highlight ? "text-white" : "text-blue-600"
                      }`}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Button */}
              <button
                className={`mt-8 py-2 px-4 rounded-lg font-medium transition ${
                  plan.highlight
                    ? "bg-white text-blue-600 hover:bg-gray-200"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
