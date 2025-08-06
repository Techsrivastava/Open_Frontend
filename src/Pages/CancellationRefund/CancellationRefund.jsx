import { Phone, Mail, MapPin, Clock, Shield, CreditCard, AlertCircle, CheckCircle } from "lucide-react"

export default function PaymentPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Payment & Cancellation Policy</h1>
          <p className="text-lg text-gray-600">
            Your journey starts with trust - understanding our policies for your peace of mind
          </p>
        </div>

        <div className="space-y-12">
          {/* Payment Methods Section */}
          <section className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-[1.02] transition-transform duration-300 border-l-4 border-[#0E2D33]">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
              <span className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                <CreditCard className="text-orange-600 w-5 h-5" />
              </span>
              Payment Methods & Security
            </h2>
            <div className="prose prose-lg">
              <p className="text-gray-600 mb-6">
                At Open Door Expeditions, we offer secure and convenient payment options for all your travel bookings:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <div className="flex items-center mb-2">
                    <Shield className="text-orange-600 w-5 h-5 mr-2" />
                    <p className="font-semibold text-gray-900">Secure Online Payments</p>
                  </div>
                  <p className="text-gray-600">Credit/Debit Cards, UPI, Net Banking, Digital Wallets</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <div className="flex items-center mb-2">
                    <CheckCircle className="text-orange-600 w-5 h-5 mr-2" />
                    <p className="font-semibold text-gray-900">Bank Transfer</p>
                  </div>
                  <p className="text-gray-600">Direct bank transfers for group bookings</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <div className="flex items-center mb-2">
                    <Shield className="text-orange-600 w-5 h-5 mr-2" />
                    <p className="font-semibold text-gray-900">EMI Options</p>
                  </div>
                  <p className="text-gray-600">Flexible payment plans available</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <div className="flex items-center mb-2">
                    <CheckCircle className="text-orange-600 w-5 h-5 mr-2" />
                    <p className="font-semibold text-gray-900">Cash Payments</p>
                  </div>
                  <p className="text-gray-600">At our office for local bookings</p>
                </div>
              </div>
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start">
                  <AlertCircle className="text-blue-600 w-5 h-5 mr-2 mt-0.5" />
                  <p className="text-blue-800 text-sm">
                    All online transactions are secured with 256-bit SSL encryption. We never store your payment
                    information on our servers.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Cancellation Policy Section */}
          <section className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-[1.02] transition-transform duration-300 border-l-4 border-[#0E2D33]">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
              <span className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-orange-600 font-bold">1</span>
              </span>
              Cancellation Policy
            </h2>
            <div className="prose prose-lg">
              <p className="text-gray-600 mb-6">
                To finalize the trip, complete payment should be received before date of journey. Initial booking amount
                should be paid in advance according to the following cancellation policies:
              </p>

              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Standard Cancellation Terms</h3>
                <div className="grid gap-4">
                  <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                    <p className="font-semibold text-gray-900">45+ days before departure</p>
                    <p className="text-gray-600">100% refund (minus processing fees)</p>
                  </div>
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                    <p className="font-semibold text-gray-900">31-44 days before departure</p>
                    <p className="text-gray-600">75% refund of total trip cost</p>
                  </div>
                  <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-4 rounded-lg border border-yellow-200">
                    <p className="font-semibold text-gray-900">16-30 days before departure</p>
                    <p className="text-gray-600">50% refund of total trip cost</p>
                  </div>
                  <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg border border-orange-200">
                    <p className="font-semibold text-gray-900">8-15 days before departure</p>
                    <p className="text-gray-600">25% refund of total trip cost</p>
                  </div>
                  <div className="bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-lg border border-red-200">
                    <p className="font-semibold text-gray-900">0-7 days before departure</p>
                    <p className="text-gray-600">No refund</p>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Schedule</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                    <p className="font-semibold text-gray-900">Initial Booking Amount</p>
                    <p className="text-gray-600">25% of total trip cost at the time of booking</p>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                    <p className="font-semibold text-gray-900">Final Payment</p>
                    <p className="text-gray-600">Remaining 75% must be paid 15 days before departure</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Important Conditions</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#0E2D33] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    All cancellation requests must be submitted in writing via email to support@trippyindia.com
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#0E2D33] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Cancellation charges will be calculated from the date of receipt of written cancellation request
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#0E2D33] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    No refund will be provided for unused services during the trip
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#0E2D33] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Processing fees and payment gateway charges are non-refundable
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#0E2D33] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Refunds will be processed within 15-20 working days after cancellation approval
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start">
                  <AlertCircle className="text-blue-600 w-5 h-5 mr-2 mt-0.5" />
                  <p className="text-blue-800 text-sm">
                    <strong>Note:</strong> In case of natural calamities, political unrest, or government restrictions
                    that prevent travel, special consideration will be given on a case-by-case basis. Travel insurance
                    is highly recommended for all bookings.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Refund Process Section */}
          <section className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-[1.02] transition-transform duration-300 border-l-4 border-[#0E2D33]">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
              <span className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-orange-600 font-bold">2</span>
              </span>
              Refund Process
            </h2>
            <div className="prose prose-lg">
              <p className="text-gray-600 mb-6">Our refund process is designed to be simple and transparent:</p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-orange-600 font-bold">1</span>
                  </span>
                  <p className="text-gray-600">
                    Submit your cancellation request through our website or email support@trippyindia.com
                  </p>
                </div>
                <div className="flex items-start">
                  <span className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-orange-600 font-bold">2</span>
                  </span>
                  <p className="text-gray-600">Our team will review your request within 24-48 hours</p>
                </div>
                <div className="flex items-start">
                  <span className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-orange-600 font-bold">3</span>
                  </span>
                  <p className="text-gray-600">Once approved, refunds will be processed within 7-10 business days</p>
                </div>
                <div className="flex items-start">
                  <span className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-orange-600 font-bold">4</span>
                  </span>
                  <p className="text-gray-600">
                    Refunds will be issued to the original payment method used for booking
                  </p>
                </div>
              </div>
              <p className="text-gray-600 mt-6 italic bg-gray-50 p-3 rounded-lg">
                <strong>Note:</strong> Processing fees charged by payment gateways are non-refundable
              </p>
            </div>
          </section>

          {/* Special Circumstances Section */}
          <section className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-[1.02] transition-transform duration-300 border-l-4 border-[#0E2D33]">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
              <span className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-orange-600 font-bold">3</span>
              </span>
              Special Circumstances
            </h2>
            <div className="prose prose-lg">
              <p className="text-gray-600 mb-6">
                We understand that certain situations may require special consideration:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <p className="font-semibold text-gray-900">Medical Emergencies</p>
                  <p className="text-gray-600">With valid documentation (doctor's certificate required)</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <p className="font-semibold text-gray-900">Natural Disasters</p>
                  <p className="text-gray-600">Or political unrest at the destination</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <p className="font-semibold text-gray-900">Travel Restrictions</p>
                  <p className="text-gray-600">Government-imposed lockdowns or restrictions</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <p className="font-semibold text-gray-900">Family Emergencies</p>
                  <p className="text-gray-600">Death in the immediate family (with valid documentation)</p>
                </div>
              </div>
            </div>
          </section>

          {/* Group Bookings Section */}
          <section className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-[1.02] transition-transform duration-300 border-l-4 border-[#0E2D33]">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
              <span className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-orange-600 font-bold">4</span>
              </span>
              Group Bookings
            </h2>
            <div className="prose prose-lg">
              <p className="text-gray-600 mb-6">For group bookings (10 or more people), special terms apply:</p>
              <div className="grid gap-4">
                <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                  <p className="font-semibold text-gray-900">45+ days before trip</p>
                  <p className="text-gray-600">90% refund</p>
                </div>
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                  <p className="font-semibold text-gray-900">30-44 days before trip</p>
                  <p className="text-gray-600">70% refund</p>
                </div>
                <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-4 rounded-lg border border-yellow-200">
                  <p className="font-semibold text-gray-900">15-29 days before trip</p>
                  <p className="text-gray-600">40% refund</p>
                </div>
                <div className="bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-lg border border-red-200">
                  <p className="font-semibold text-gray-900">Less than 15 days</p>
                  <p className="text-gray-600">No refund</p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
        

          {/* Important Notes Section */}
          <section className="bg-gradient-to-r from-[#0E2D33] to-red-500 rounded-2xl shadow-lg p-8 text-white">
            <h2 className="text-2xl font-semibold mb-6 flex items-center">
              <AlertCircle className="w-8 h-8 mr-4" />
              Important Notes
            </h2>
            <div className="space-y-4">
              <p className="text-orange-100">
                • All policies are subject to change without prior notice. Please check our website for the most current
                version.
              </p>
              <p className="text-orange-100">• Refund timelines may vary during peak seasons and festivals.</p>
              <p className="text-orange-100">
                • For international trips, additional terms and conditions may apply based on destination country
                regulations.
              </p>
              <p className="text-orange-100">
                • Travel insurance is highly recommended for all bookings to protect against unforeseen circumstances.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
