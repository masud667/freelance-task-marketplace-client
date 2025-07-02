
import React from 'react';
import { FaFileContract, FaLock, FaUserShield, FaExclamationTriangle, FaBalanceScale } from 'react-icons/fa';
import Header from '../Components/Header/Header';

const TermsPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <Header></Header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-100 text-teal-600 mb-6">
            <FaFileContract className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Terms and Conditions</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Last updated: July 2, 2025
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Table of Contents */}
          <div className="bg-gray-50 p-6 border-b">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Table of Contents</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <li><a href="#introduction" className="text-teal-600 hover:underline flex items-center"><FaFileContract className="mr-2" /> Introduction</a></li>
              <li><a href="#accounts" className="text-teal-600 hover:underline flex items-center"><FaLock className="mr-2" /> User Accounts</a></li>
              <li><a href="#services" className="text-teal-600 hover:underline flex items-center"><FaUserShield className="mr-2" /> Services</a></li>
              <li><a href="#payments" className="text-teal-600 hover:underline flex items-center"><FaBalanceScale className="mr-2" /> Payments & Fees</a></li>
              <li><a href="#disputes" className="text-teal-600 hover:underline flex items-center"><FaExclamationTriangle className="mr-2" /> Dispute Resolution</a></li>
              <li><a href="#intellectual" className="text-teal-600 hover:underline flex items-center">📝 Intellectual Property</a></li>
              <li><a href="#termination" className="text-teal-600 hover:underline flex items-center">⛔ Account Termination</a></li>
              <li><a href="#liability" className="text-teal-600 hover:underline flex items-center">⚖️ Liability</a></li>
            </ul>
          </div>

          {/* Terms Content */}
          <div className="p-6 md:p-10">
            <div className="prose max-w-none">
              {/* Introduction */}
              <section id="introduction" className="mb-12 scroll-mt-20">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <FaFileContract className="mr-3 text-teal-500" />
                  1. Introduction
                </h2>
                <p className="text-gray-700 mb-4">
                  Welcome to TaskFlow Marketplace ("Platform"). These Terms and Conditions ("Terms") govern your access to and use of our website, services, and applications (collectively, the "Services").
                </p>
                <p className="text-gray-700 mb-4">
                  By accessing or using our Services, you agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, you may not access or use our Services.
                </p>
                <p className="text-gray-700">
                  We reserve the right to modify these Terms at any time. We will notify you of significant changes through our platform or via email. Your continued use of the Services after such notification constitutes acceptance of the modified Terms.
                </p>
              </section>

              {/* User Accounts */}
              <section id="accounts" className="mb-12 scroll-mt-20">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <FaLock className="mr-3 text-teal-500" />
                  2. User Accounts
                </h2>
                <p className="text-gray-700 mb-4">
                  To access certain features of our Services, you must create an account ("Account"). You agree to:
                </p>
                <ul className="list-disc pl-5 text-gray-700 mb-4 space-y-2">
                  <li>Provide accurate, current, and complete information during registration</li>
                  <li>Maintain and promptly update your Account information</li>
                  <li>Maintain the security of your password and accept all risks of unauthorized access</li>
                  <li>Notify us immediately if you discover or suspect any security breaches related to the Services</li>
                  <li>Take responsibility for all activities that occur under your Account</li>
                </ul>
                <div className="bg-teal-50 p-4 rounded-lg border border-teal-100">
                  <h3 className="font-bold text-teal-800 mb-2">Account Types:</h3>
                  <ul className="list-disc pl-5 text-teal-700">
                    <li><strong>Client Accounts:</strong> For those seeking to hire freelancers</li>
                    <li><strong>Freelancer Accounts:</strong> For those offering services</li>
                    <li><strong>Agency Accounts:</strong> For teams of freelancers working together</li>
                  </ul>
                </div>
              </section>

              {/* Services */}
              <section id="services" className="mb-12 scroll-mt-20">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <FaUserShield className="mr-3 text-teal-500" />
                  3. Services
                </h2>
                <p className="text-gray-700 mb-4">
                  TaskFlow Marketplace provides a platform that connects Clients with Freelancers. We are not a party to any service agreements between Clients and Freelancers.
                </p>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">3.1 Client Responsibilities</h3>
                <ul className="list-disc pl-5 text-gray-700 mb-4 space-y-2">
                  <li>Provide clear project requirements and deliverables</li>
                  <li>Make timely payments through our secure payment system</li>
                  <li>Provide constructive feedback to freelancers</li>
                  <li>Respect freelancers' time and expertise</li>
                </ul>
                
                <h3 className="text-xl font-semibold text-gray-800 mb-3">3.2 Freelancer Responsibilities</h3>
                <ul className="list-disc pl-5 text-gray-700 mb-4 space-y-2">
                  <li>Deliver work that meets the project requirements</li>
                  <li>Communicate professionally and promptly with clients</li>
                  <li>Meet agreed-upon deadlines</li>
                  <li>Only offer services you are qualified to perform</li>
                </ul>
                
                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                  <h3 className="font-bold text-yellow-800 mb-2">Prohibited Services:</h3>
                  <p className="text-yellow-700">
                    Users may not offer or request services that are illegal, promote illegal activity, or violate our Acceptable Use Policy. This includes but is not limited to: academic cheating services, illegal goods, hacking services, and adult content.
                  </p>
                </div>
              </section>

              {/* Payments & Fees */}
              <section id="payments" className="mb-12 scroll-mt-20">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <FaBalanceScale className="mr-3 text-teal-500" />
                  4. Payments & Fees
                </h2>
                <p className="text-gray-700 mb-4">
                  TaskFlow uses a secure third-party payment processor to handle all transactions. All payments must be made through the Platform.
                </p>
                
                <h3 className="text-xl font-semibold text-gray-800 mb-3">4.1 Service Fees</h3>
                <div className="overflow-x-auto">
                  <table className="table w-full border-collapse border border-gray-200">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 p-3 text-left">Transaction Type</th>
                        <th className="border border-gray-300 p-3 text-left">Fee</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 p-3">Client Payment Processing</td>
                        <td className="border border-gray-300 p-3">2.9% + $0.30 per transaction</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-3">Freelancer Service Fee (under $500)</td>
                        <td className="border border-gray-300 p-3">20%</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-3">Freelancer Service Fee ($500-$10,000)</td>
                        <td className="border border-gray-300 p-3">15%</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-3">Freelancer Service Fee (over $10,000)</td>
                        <td className="border border-gray-300 p-3">10%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                <p className="text-gray-700 mt-4">
                  Fees are subject to change with 30 days notice. All fees are non-refundable except as required by law.
                </p>
                
                <h3 className="text-xl font-semibold text-gray-800 my-3">4.2 Disbursements</h3>
                <p className="text-gray-700 mb-4">
                  Freelancers may request payment disbursement once per week. Processing time is 3-5 business days. Minimum disbursement amount is $50.
                </p>
              </section>

              {/* Dispute Resolution */}
              <section id="disputes" className="mb-12 scroll-mt-20">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <FaExclamationTriangle className="mr-3 text-teal-500" />
                  5. Dispute Resolution
                </h2>
                <p className="text-gray-700 mb-4">
                  In the event of a dispute between a Client and Freelancer, both parties agree to first attempt to resolve the matter directly through communication on our platform.
                </p>
                
                <h3 className="text-xl font-semibold text-gray-800 mb-3">5.1 Mediation Process</h3>
                <ol className="list-decimal pl-5 text-gray-700 mb-4 space-y-2">
                  <li>Submit a dispute ticket through our Resolution Center</li>
                  <li>Provide all relevant documentation and communication</li>
                  <li>Our mediation team will review within 3 business days</li>
                  <li>We may request additional information from both parties</li>
                  <li>A resolution proposal will be provided within 10 business days</li>
                </ol>
                
                <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                  <h3 className="font-bold text-red-800 mb-2">Binding Arbitration:</h3>
                  <p className="text-red-700">
                    Any dispute not resolved through mediation will be resolved through binding arbitration in accordance with the American Arbitration Association's rules. Arbitration will take place in San Francisco, California.
                  </p>
                </div>
              </section>

              {/* Additional Sections */}
              <section id="intellectual" className="mb-12 scroll-mt-20">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">6. Intellectual Property</h2>
                <p className="text-gray-700">
                  Unless otherwise agreed in writing, all work product created by a Freelancer for a Client becomes the exclusive property of the Client upon full payment. Freelancers retain the right to display work in their portfolios unless otherwise specified.
                </p>
              </section>

              <section id="termination" className="mb-12 scroll-mt-20">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">7. Account Termination</h2>
                <p className="text-gray-700 mb-4">
                  We may suspend or terminate your Account at any time for any reason, including violation of these Terms. Upon termination, you lose access to the Services and any data associated with your Account.
                </p>
                <p className="text-gray-700">
                  Users may terminate their Accounts at any time through Account Settings. Outstanding payments must be settled before account closure.
                </p>
              </section>

              <section id="liability" className="mb-12 scroll-mt-20">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">8. Limitation of Liability</h2>
                <p className="text-gray-700">
                  TaskFlow Marketplace shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your access to or use of the Services. Our total liability to you for any claims is limited to the amount you have paid us in fees during the six-month period preceding the claim.
                </p>
              </section>
            </div>
          </div>
        </div>

        {/* Acceptance Section */}
        <div className="mt-12 bg-gradient-to-r from-teal-500 to-purple-600 rounded-2xl p-8 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:mr-6">
              <h3 className="text-2xl font-bold mb-2">Acceptance of Terms</h3>
              <p className="opacity-90">By using TaskFlow Marketplace, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.</p>
            </div>
            <div>
              <button className="btn btn-lg bg-white text-teal-600 hover:bg-gray-100 rounded-full px-8">
                I Accept
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">TaskFlow Marketplace</h3>
            <p className="text-gray-400">
              Connecting businesses with top freelance talent worldwide since 2025.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Help Center</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>© 2025 TaskFlow Marketplace. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default TermsPage;