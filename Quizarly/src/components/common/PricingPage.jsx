import React, { useState } from 'react';
import { 
  Check, 
  Star, 
  Users, 
  TrendingUp, 
  Shield, 
  Zap, 
  Crown, 
  BarChart3,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  Award,
  Clock
} from 'lucide-react';

const QuizarlyPricingPage = () => {
  const [isYearly, setIsYearly] = useState(false);
  const [openFAQ, setOpenFAQ] = useState(null);
  const [hoveredPlan, setHoveredPlan] = useState(null);

  const plans = [
    {
      name: "Free",
      subtitle: "Starter",
      monthlyPrice: 0,
      yearlyPrice: 0,
      currency: "₦",
      features: [
        "Access to daily quizzes (10 per day)",
        "Leaderboards (local ranking only)",
        "1 learning streak tracker",
        "Ads supported"
      ],
      buttonText: "Get Started",
      buttonStyle: "border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white",
      popular: false,
      icon: <Star className="w-6 h-6" />,
      color: "from-gray-50 to-gray-100"
    },
    {
      name: "Standard",
      subtitle: "Pro Learner",
      monthlyPrice: 2500,
      yearlyPrice: 25000,
      currency: "₦",
      features: [
        "Unlimited quizzes and challenges",
        "Full leaderboard access (local + global ranking)",
        "5 custom learning streak trackers",
        "Ad-free experience",
        "Progress reports & insights"
      ],
      buttonText: "Subscribe Now",
      buttonStyle: "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:scale-105",
      popular: true,
      icon: <TrendingUp className="w-6 h-6" />,
      color: "from-purple-50 to-blue-50"
    },
    {
      name: "Premium",
      subtitle: "Quiz Master",
      monthlyPrice: 5000,
      yearlyPrice: 50000,
      currency: "₦",
      features: [
        "Everything in Pro Learner PLUS:",
        "Advanced analytics & personalized insights",
        "Family/Group access (up to 5 accounts)",
        "Exclusive challenges and rewards",
        "Early access to new features",
        "Priority support"
      ],
      buttonText: "Go Premium",
      buttonStyle: "bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:scale-105",
      popular: false,
      icon: <Crown className="w-6 h-6" />,
      color: "from-yellow-50 to-orange-50"
    }
  ];

  const faqs = [
    {
      question: "Can I cancel anytime?",
      answer: "Yes! You can cancel your subscription at any time. Your access will continue until the end of your current billing period, and you won't be charged again."
    },
    {
      question: "Do you offer free trials?",
      answer: "Our Free plan gives you access to daily quizzes and basic features forever. For paid plans, you can start with our Free plan and upgrade anytime to experience premium features."
    },
    {
      question: "How secure is my data?",
      answer: "We take data security very seriously. All your information is encrypted in transit and at rest. We follow industry best practices and comply with international data protection standards."
    }
  ];

  const getDisplayPrice = (plan) => {
    if (plan.monthlyPrice === 0) return "Free";
    const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
    const period = isYearly ? "year" : "month";
    return `${plan.currency}${price.toLocaleString()} / ${period}`;
  };

  const getSavings = (plan) => {
    if (plan.monthlyPrice === 0) return null;
    const yearlyMonthly = plan.yearlyPrice / 12;
    const savings = ((plan.monthlyPrice - yearlyMonthly) / plan.monthlyPrice * 100).toFixed(0);
    return savings > 0 ? `Save ${savings}%` : null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-6">
              Simple, Transparent Pricing for Everyone
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Choose a plan that works for you — whether you're just getting started or you're a pro learner.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transform transition-all duration-200 shadow-lg">
                Get Started Free
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold hover:border-purple-600 hover:text-purple-600 transition-all duration-200">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Discount Banner */}
      <section className="py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2">
            <Award className="w-5 h-5" />
            <span className="font-semibold">Save 20% when you pay yearly!</span>
            <Award className="w-5 h-5" />
          </div>
        </div>
      </section>

      {/* Pricing Toggle */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="flex justify-center mb-12">
            <div className="bg-gray-100 p-2 rounded-full flex items-center">
              <button
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
                  !isYearly 
                    ? 'bg-white text-purple-600 shadow-sm' 
                    : 'text-gray-600 hover:text-purple-600'
                }`}
                onClick={() => setIsYearly(false)}
              >
                Monthly
              </button>
              <button
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
                  isYearly 
                    ? 'bg-white text-purple-600 shadow-sm' 
                    : 'text-gray-600 hover:text-purple-600'
                }`}
                onClick={() => setIsYearly(true)}
              >
                Yearly
                <span className="ml-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">-20%</span>
              </button>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={plan.name}
                className={`relative bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${
                  plan.popular ? 'ring-2 ring-purple-500 scale-105' : ''
                } ${hoveredPlan === index ? 'scale-105' : ''}`}
                onMouseEnter={() => setHoveredPlan(index)}
                onMouseLeave={() => setHoveredPlan(null)}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                      <Star className="w-4 h-4" />
                      Most Popular
                    </div>
                  </div>
                )}

                <div className={`bg-gradient-to-br ${plan.color} p-8`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-white p-2 rounded-lg">
                      {plan.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">{plan.name}</h3>
                      <p className="text-gray-600">{plan.subtitle}</p>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-gray-800 mb-2">
                      {getDisplayPrice(plan)}
                    </div>
                    {isYearly && getSavings(plan) && (
                      <div className="text-green-600 font-semibold text-sm">
                        {getSavings(plan)}
                      </div>
                    )}
                  </div>

                  <button className={`w-full py-3 px-6 rounded-full font-semibold transition-all duration-200 ${plan.buttonStyle}`}>
                    {plan.buttonText}
                  </button>
                </div>

                <div className="p-8">
                  <ul className="space-y-4">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Choose Quizarly?</h2>
          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Community Driven</h3>
              <p className="text-sm text-gray-600">Join thousands of learners worldwide</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Track Progress</h3>
              <p className="text-sm text-gray-600">Detailed analytics and insights</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">AI-Powered</h3>
              <p className="text-sm text-gray-600">Smart quiz generation and recommendations</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Secure & Safe</h3>
              <p className="text-sm text-gray-600">Your data is protected and private</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm mb-4 overflow-hidden">
                <button
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                >
                  <span className="font-semibold text-gray-800">{faq.question}</span>
                  {openFAQ === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                {openFAQ === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee Badge */}
      <section className="py-16 bg-gradient-to-r from-green-500 to-blue-500 text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <Shield className="w-12 h-12" />
            <div>
              <h3 className="text-2xl font-bold">100% Satisfaction Guarantee</h3>
              <p className="text-lg opacity-90">Cancel anytime — no questions asked</p>
            </div>
          </div>
          
          <div className="mt-8">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:scale-105 transform transition-all duration-200 shadow-lg">
              Start Your Free Account Today
            </button>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-6">
            Our support team is here to help you choose the right plan.
          </p>
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transform transition-all duration-200 shadow-lg flex items-center justify-center gap-2 mx-auto">
            <MessageCircle className="w-5 h-5" />
            Contact Support
          </button>
        </div>
      </section>
    </div>
  );
};

export default QuizarlyPricingPage;