import { Heart, Plus, Shield, Pill, Activity } from 'lucide-react';
import { Brain, Compass, Smartphone, PaintRoller, FileSearch, ArrowDown, ArrowRight } from 'lucide-react';

import profilePhoto from '../assets/ff7fded74461348fcd1238b77ab9f44827b6b932.png';
import tata1mgLogo from '../assets/3c28cbd252340cfb2173fa175350fa333fc3662f.png';
import pharmEasyLogo from '../assets/3a649cefb2b0649c6068ad15a1c15018cc6d7261.png';
// Navigation
import navbarImage from '../assets/c916b42faa88ad302c8ca88edc4bcb0c648eae53.png';
// User Flows (Section 4.1)
import medicineFlow from '../assets/8bd63e485928264ab4bad398cab5619f3302db4b.png';
import doctorFlow from '../assets/8371ac09dfb35aaefe6e369834fa1159c19be6e2.png';
// SiteMap Flows (Section 4.2)
import doctorInfoFlow from '../assets/8aa82081867943e441ef17045119c10c875ec97f.png';
import homeMenuFlow from '../assets/596098c35374de1c1e689bb4365aad499941f916.png';
import doctorMenuFlow from '../assets/5d28b1b2217251f964c97fb9cd1769fa883fed16.png';
import medicinePurchaseFlow from '../assets/9e21b125626c002f5fd3c43577dbae0cf47205c4.png';
import siteMapFull from '../assets/100e041cf1d57cd9fbc7df249220e028b76a43c9.png';
// Wireframes (Section 4.3)
import wireframeHome from '../assets/29f990c80a00edc19695138a51a60e7b6d2a3f8d.png';
import wireframeDoctor from '../assets/dcf3272b2e204e6f4dae40bce05885ea85e8862c.png';
import wireframeMedicineDefault from '../assets/8606ed54ab3c3e4066c5c1260093b4719ddea55d.png';
import wireframeMedicineScrolled from '../assets/ee5a49ed384ac2bea25c7b74f2baac0d46a6c84f.png';
import wireframeDoctorApptDefault from '../assets/cd23f74e75228d66a623f1bd4880e06e1c8b29e0.png';
import wireframeDoctorApptScrolled from '../assets/4809b05a6c4815f473c9c8ed78ddd4733f523166.png';
// High-Fidelity Screens (Section 5.1)
import hifiHome from '../assets/dbee118319747f502f7dc1bfc3403bf38648c5ee.png';
import hifiMedicine from '../assets/eaeebc543e0a5a53652902866c9ca8c778f3cb21.png';
import hifiProfile from '../assets/a16eaa6f5d9eb7b6f6658b925e70dc94bebe313f.png';
import hifiBookAppointment from '../assets/14929c3a9cf6bec9dca506fc1d78f2223288b359.png';
import hifiDoctorList from '../assets/39ef9445fe5abd8a28bae3d0babbb11ced755f1f.png';
import hifiConsultationCompleted from '../assets/6d58679e02c09bc1100dafd1fad245c698769993.png';
// Medicine Purchase Flow (Section 5.2)
import flowMedicineSearch from '../assets/dbee118319747f502f7dc1bfc3403bf38648c5ee.png';
import flowMedicineList from '../assets/b82d60c3bae4281430b71b1375ac953f637c57b1.png';
import flowMedicineDetail from '../assets/eaeebc543e0a5a53652902866c9ca8c778f3cb21.png';
import flowOrderSummary from '../assets/01c14bb8cb74dbf592da8ef0a67ea630010fe2ca.png';
import flowPayment from '../assets/88cdcaf64b55dc7bab5891db70cea2867db95b51.png';
import flowOrderConfirmed from '../assets/445b64ce8f85bf985edf6d2331df25c80340ded8.png';
import flowTrackOrder from '../assets/531e82ae4f7b663ab62357a27022652a0556f4e3.png';


export default function App() {
  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Label */}
        <div className="inline-block mb-8">
          <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
            <span className="text-xl">1.1 Project Overview</span>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-6xl font-bold mb-12">Product Overview</h1>

        {/* About the Product Card */}
        <div className="mb-8 p-8 border-2 border-gray-300 rounded-3xl bg-white">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-6">About the Product</h2>
              <p className="text-xl text-gray-500 leading-relaxed">
                A healthcare app to find doctor, book appointments, order medicines and health products, schedule lab tests, and manage care easily
              </p>
            </div>
            <div className="flex-shrink-0">
              <div className="relative w-48 h-48 flex items-center justify-center">
                {/* Healthcare illustration */}
                <div className="relative">
                  {/* Phone illustration */}
                  <div className="w-32 h-40 bg-gradient-to-br from-orange-400 to-orange-300 rounded-2xl relative shadow-lg">
                    <div className="absolute inset-2 bg-white rounded-xl flex flex-col items-center justify-center p-2">
                      <div className="w-12 h-12 bg-red-400 rounded-lg flex items-center justify-center mb-2">
                        <Heart className="w-6 h-6 text-white fill-current" />
                      </div>
                      <div className="space-y-1 w-full">
                        <div className="h-1.5 bg-blue-400 rounded w-3/4 mx-auto"></div>
                        <div className="h-1.5 bg-blue-300 rounded w-1/2 mx-auto"></div>
                      </div>
                    </div>
                  </div>
                  {/* Floating icons */}
                  <div className="absolute -top-2 -left-2 w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center">
                    <Plus className="w-4 h-4 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-2 w-8 h-8 bg-red-400 rounded-full flex items-center justify-center">
                    <Heart className="w-4 h-4 text-white fill-current" />
                  </div>
                  <div className="absolute -bottom-2 -left-3 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                    <Pill className="w-3 h-3 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-3 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center border-4 border-white">
                    <Plus className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="absolute bottom-4 -left-6 w-8 h-10 bg-red-400 rounded">
                    <div className="w-full h-full flex items-center justify-center text-white">
                      <div className="w-1 h-6 bg-white"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product for whom Card */}
        <div className="mb-8 p-8 border-2 border-gray-300 rounded-3xl bg-white">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex-shrink-0">
              {/* Diverse people illustration */}
              <div className="w-56 h-48 relative">
                <div className="grid grid-cols-3 gap-2">
                  {/* Row 1 */}
                  <div className="w-16 h-16 bg-blue-300 rounded-full"></div>
                  <div className="w-16 h-16 bg-orange-300 rounded-full"></div>
                  <div className="w-16 h-16 bg-yellow-200 rounded-full"></div>
                  {/* Row 2 */}
                  <div className="w-16 h-16 bg-red-300 rounded-full"></div>
                  <div className="w-16 h-16 bg-purple-300 rounded-full"></div>
                  <div className="w-16 h-16 bg-orange-400 rounded-full"></div>
                  {/* Row 3 */}
                  <div className="w-16 h-16 bg-blue-400 rounded-full"></div>
                  <div className="w-16 h-16 bg-orange-300 rounded-full"></div>
                  <div className="w-16 h-16 bg-yellow-300 rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-6">Product for whom</h2>
              <p className="text-xl text-gray-500 leading-relaxed">
                Indian users across different age group seeking quick and accessible healthcare services
              </p>
            </div>
          </div>
        </div>

        {/* Purpose of Product Card */}
        <div className="mb-12 p-8 border-2 border-gray-300 rounded-3xl bg-white">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-6">Purpose of Product</h2>
              <ol className="space-y-4 text-xl text-gray-500">
                <li>1. Faster, low friction flows</li>
                <li>2. Clean and Simple navigation</li>
                <li>3. Improved safety and trust</li>
              </ol>
            </div>
            <div className="flex-shrink-0">
              {/* Target illustration */}
              <div className="w-40 h-40 relative flex items-center justify-center">
                <div className="w-32 h-32 bg-red-400 rounded-full flex items-center justify-center">
                  <div className="w-24 h-24 bg-red-300 rounded-full flex items-center justify-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <div className="w-8 h-8 bg-red-500 rounded-full"></div>
                    </div>
                  </div>
                </div>
                {/* Dart */}
                <div className="absolute top-8 right-4">
                  <div className="relative">
                    <div className="w-2 h-12 bg-gray-800 rounded-full transform rotate-45"></div>
                    <div className="absolute -top-1 -left-1 w-6 h-6 bg-yellow-400 rounded-full"></div>
                    <div className="absolute -top-1 -left-1 w-6 h-6 bg-yellow-300 rounded-full opacity-70 transform scale-125"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Identity */}
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-center">
            <div className="w-28 h-28 bg-blue-600 rounded-full flex items-center justify-center mb-2">
              <div className="text-white text-4xl font-bold">MD</div>
            </div>
            <span className="text-gray-500 text-lg">Logo</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4">PRODUCT IDENTITY</h3>
            <p className="text-xl mb-2">
              <span className="font-bold">Name:</span> <span className="text-gray-500">MeDoc</span>
            </p>
            <p className="text-xl">
              <span className="font-bold">Tagline:</span> <span className="text-gray-500">Simple Care. Trusted access.</span>
            </p>
          </div>
        </div>

        {/* Role & Responsibilities Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">1.2 Project Overview</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-12">Role & Responsibilities</h1>

          {/* Designer Card */}
          <div className="mb-8 p-10 bg-gray-50 rounded-3xl">
            <div className="flex items-start gap-8">
              <div className="flex-shrink-0">
                <img 
                  src={profilePhoto} 
                  alt="Rohit Shrivastava" 
                  className="w-40 h-40 rounded-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl mb-4">
                  <span className="font-normal">Designer : </span>
                  <span className="text-gray-400">Rohit Shrivastava</span>
                </h2>
                <h3 className="text-3xl font-normal mb-6">Responsibilities :</h3>
                <ol className="space-y-3 text-2xl text-gray-400">
                  <li>1. Secondary research</li>
                  <li>2. Insight synthesis</li>
                  <li>3. Information architecture</li>
                  <li>4. Design Style</li>
                  <li>5. UI design and prototyping</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Tools & Software Card */}
          <div className="p-10 border-2 border-gray-300 rounded-3xl bg-white">
            <h2 className="text-2xl font-bold mb-8">TOOLS & SOFTWARE USED:</h2>
            
            <div className="space-y-8">
              {/* Figma */}
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center">
                  <svg viewBox="0 0 38 57" className="w-10 h-14">
                    <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 0 1 9.5-9.5H38a9.5 9.5 0 1 1 0 19h-9.5a9.5 9.5 0 0 1-9.5-9.5z" transform="translate(-19)"/>
                    <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/>
                    <path fill="#ff7262" d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5z"/>
                    <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5z"/>
                    <path fill="#a259ff" d="M19 0h9.5a9.5 9.5 0 1 1 0 19H19V0z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-medium mb-2">Figma & FigJam</h3>
                  <p className="text-xl text-gray-400">For UI Design, User Flow and SiteMap</p>
                </div>
              </div>

              {/* Google Docs */}
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-14 h-14 bg-blue-500 rounded-lg flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 text-white fill-current">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/>
                    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="white" strokeWidth="1.5" fill="none"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-medium mb-2">Google Docs</h3>
                  <p className="text-xl text-gray-400">For UX Research documentation</p>
                </div>
              </div>

              {/* Balsamiq */}
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center">
                  <svg viewBox="0 0 48 48" className="w-12 h-12">
                    <path fill="#a61e4d" d="M8 8 L16 4 L24 8 L16 12 Z M24 8 L32 4 L40 8 L32 12 Z M16 12 L24 16 L16 20 L8 16 Z M32 12 L40 16 L32 20 L24 16 Z M16 20 L24 24 L16 28 L8 24 Z M32 20 L40 24 L32 28 L24 24 Z M16 28 L24 32 L16 36 L8 32 Z M32 28 L40 32 L32 36 L24 32 Z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-medium mb-2">Balsamiq</h3>
                  <p className="text-xl text-gray-400">For Creating Wireframes</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* The Design Process Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">1.3 Project Overview</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-12">The Design Process</h1>

          {/* Timeline Items */}
          <div className="space-y-6 mb-12">
            {/* Research and Understanding */}
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                <Brain className="w-10 h-10 text-gray-700" />
              </div>
              <div className="flex-1 pt-4">
                <h3 className="text-3xl font-bold mb-1">Research and Understanding</h3>
                <p className="text-2xl text-gray-400">Feb 1 - Feb 7</p>
              </div>
            </div>

            {/* Product Definition and Strategy */}
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                <Compass className="w-10 h-10 text-gray-700" />
              </div>
              <div className="flex-1 pt-4">
                <h3 className="text-3xl font-bold mb-1">Product Definition and Strategy</h3>
                <p className="text-2xl text-gray-400">Feb 8 - Feb 14</p>
              </div>
            </div>

            {/* Wireframing & Interaction Design */}
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                <Smartphone className="w-10 h-10 text-gray-700" />
              </div>
              <div className="flex-1 pt-4">
                <h3 className="text-3xl font-bold mb-1">Wireframing & Interaction Design</h3>
                <p className="text-2xl text-gray-400">Feb 15 to Feb 21</p>
              </div>
            </div>

            {/* Visual design & System */}
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                <PaintRoller className="w-10 h-10 text-gray-700" />
              </div>
              <div className="flex-1 pt-4">
                <h3 className="text-3xl font-bold mb-1">Visual design & System</h3>
                <p className="text-2xl text-gray-400">Feb 22 - Mar 1</p>
              </div>
            </div>
          </div>

          {/* Research Methodology Card */}
          <div className="p-10 border-2 border-gray-300 rounded-3xl bg-white">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-20 h-20">
                    {/* Document */}
                    <rect x="20" y="10" width="50" height="70" fill="#3b82f6" rx="2" />
                    <rect x="25" y="15" width="40" height="60" fill="#60a5fa" rx="1" />
                    {/* Text lines */}
                    <line x1="30" y1="22" x2="60" y2="22" stroke="white" strokeWidth="2" />
                    <line x1="30" y1="28" x2="60" y2="28" stroke="white" strokeWidth="2" />
                    <line x1="30" y1="34" x2="55" y2="34" stroke="white" strokeWidth="2" />
                    <line x1="30" y1="40" x2="60" y2="40" stroke="white" strokeWidth="2" />
                    <line x1="30" y1="46" x2="50" y2="46" stroke="white" strokeWidth="2" />
                    {/* Magnifying glass */}
                    <circle cx="62" cy="62" r="12" fill="none" stroke="#1e40af" strokeWidth="3" />
                    <circle cx="62" cy="62" r="8" fill="none" stroke="#1e40af" strokeWidth="2" />
                    <line x1="71" y1="71" x2="80" y2="80" stroke="#1e40af" strokeWidth="4" strokeLinecap="round" />
                    {/* Gear */}
                    <circle cx="62" cy="62" r="6" fill="#1e40af" />
                    <circle cx="62" cy="56" r="2" fill="white" />
                    <circle cx="62" cy="68" r="2" fill="white" />
                    <circle cx="56" cy="62" r="2" fill="white" />
                    <circle cx="68" cy="62" r="2" fill="white" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold mb-4">Research Methodology</h3>
                <p className="text-xl text-gray-400 leading-relaxed">
                  Secondary Research using competitor analysis, user reviews, and market insights to identify user needs and pain points
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Behavior Insights Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">2.1 User Research</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">Behavior Insights</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Identifying real usage trends to inform smarter design decisions
          </p>

          {/* Feature Analysis */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Feature Analysis:</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Most Used */}
              <div className="border-2 border-gray-300 rounded-2xl p-6 bg-white">
                <h3 className="text-xl font-bold mb-4">Most Used</h3>
                <ul className="space-y-3 text-gray-500">
                  <li>Remainders Section</li>
                  <li>Personalized Greeting & quick actions</li>
                  <li>Health concern categories</li>
                  <li>Current location / pin code selector</li>
                </ul>
              </div>

              {/* High Demand */}
              <div className="border-2 border-gray-300 rounded-2xl p-6 bg-white">
                <h3 className="text-xl font-bold mb-4">High Demand</h3>
                <ul className="space-y-3 text-gray-500">
                  <li>Online medicine ordering/delivery</li>
                  <li>Telemedicine consultations.</li>
                  <li>Health/fitness tracking</li>
                  <li>Lab tests/home collection</li>
                </ul>
              </div>

              {/* Low Engagement */}
              <div className="border-2 border-gray-300 rounded-2xl p-6 bg-white">
                <h3 className="text-xl font-bold mb-4">Low Engagement</h3>
                <ul className="space-y-3 text-gray-500">
                  <li>Mental health-specific tools</li>
                  <li>Specialized disease management</li>
                  <li>Hospital navigation/ in app maps</li>
                  <li>EHR Sharing / management</li>
                </ul>
              </div>
            </div>
          </div>

          {/* User Search Landscape */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">User Search Landscape in Healthcare Apps :</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Health Issues searched */}
              <div className="border-2 border-gray-300 rounded-2xl p-6 bg-white">
                <h3 className="text-xl font-bold mb-4">Health Issues searches</h3>
                <ul className="space-y-3 text-gray-500">
                  <li>Diabetes (Blood Sugar)</li>
                  <li>Hypertension (High BP)</li>
                  <li>Cardiovascular / Heart</li>
                  <li>Respiratory</li>
                  <li>Digestive / GI</li>
                  <li>Stress & Sleep</li>
                  <li>Skin / Dermatology</li>
                  <li>Mental Health</li>
                </ul>
              </div>

              {/* Health Products searched */}
              <div className="border-2 border-gray-300 rounded-2xl p-6 bg-white">
                <h3 className="text-xl font-bold mb-4">Health Products searched</h3>
                <ul className="space-y-3 text-gray-500">
                  <li>Skincare & Dermatology</li>
                  <li>Personal Care & Hygiene</li>
                  <li>Ayurvedic & Herbal</li>
                  <li>Medical Devices</li>
                  <li>Baby & Maternal Care</li>
                  <li>Nutrition & Health Foods</li>
                  <li>Fitness & Mobility</li>
                  <li>Sexual Wellness</li>
                </ul>
              </div>

              {/* Medicines searched */}
              <div className="border-2 border-gray-300 rounded-2xl p-6 bg-white">
                <h3 className="text-xl font-bold mb-4">Medicines searched</h3>
                <ul className="space-y-3 text-gray-500">
                  <li>Pain & Fever</li>
                  <li>Antibiotics</li>
                  <li>Anti -diabetic</li>
                  <li>Cardiovascular</li>
                  <li>Gastrointestinal</li>
                  <li>Respiratory</li>
                  <li>Vitamins & Supplements</li>
                  <li>Neurological / Psychiatric</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Primary Core Actions */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Primary Core Actions:</h2>
            
            <ol className="space-y-4 text-xl text-gray-500">
              <li>1. Medicine reminders & Refill Alerts</li>
              <li>2. Digital Health Records / Health Vault Access</li>
              <li>3. Health tips / Article & Personalized Wellness Insights</li>
              <li>4. AI -powered symptoms checker</li>
            </ol>
          </div>
        </div>

        {/* Breakdowns Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">2.2 User Research</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">Breakdowns</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Deconstructing industry realities and product flaws to inform smarter design decisions.
          </p>

          {/* Industry-Level Challenges */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Industry-Level Challenges</h2>
            
            <div className="p-8 border-2 border-gray-300 rounded-3xl bg-white">
              <ol className="space-y-8">
                <li>
                  <h3 className="text-xl font-bold mb-2">1. Interoperability Barriers</h3>
                  <p className="text-lg text-gray-400">System fail to connect and share data smoothly</p>
                </li>
                <li>
                  <h3 className="text-xl font-bold mb-2">2. Digital Health Literacy Gap</h3>
                  <p className="text-lg text-gray-400">Many users struggle to understand or navigate health apps</p>
                </li>
                <li>
                  <h3 className="text-xl font-bold mb-2">3. Clinical Validation Hurdles</h3>
                  <p className="text-lg text-gray-400">Ensuring medical accuracy and compliance is complex</p>
                </li>
                <li>
                  <h3 className="text-xl font-bold mb-2">4. Complex Payment and Workflow Design</h3>
                  <p className="text-lg text-gray-400">Apps may fail to under urgent ot high-pressure situations</p>
                </li>
              </ol>
            </div>
          </div>

          {/* Product Mistakes */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Product Mistakes:</h2>
            
            <div className="p-8 border-2 border-gray-300 rounded-3xl bg-white">
              <ol className="space-y-8">
                <li>
                  <h3 className="text-xl font-bold mb-2">1. Ignoring Real User Feedback</h3>
                  <p className="text-lg text-gray-400">Decisions made without validating with actual patients</p>
                </li>
                <li>
                  <h3 className="text-xl font-bold mb-2">2. Underestimating Healthcare Workflow Complexity</h3>
                  <p className="text-lg text-gray-400">Medical processes are simplified incorrectly, causing system friction</p>
                </li>
                <li>
                  <h3 className="text-xl font-bold mb-2">3. Building for Tech-Savvy Users Only</h3>
                  <p className="text-lg text-gray-400">Real patients, elderly users, and low-literacy users are overlooked</p>
                </li>
                <li>
                  <h3 className="text-xl font-bold mb-2">4. Rushing to Market without proper testing</h3>
                  <p className="text-lg text-gray-400">Inadequate testing leads to failure in critical health situations</p>
                </li>
              </ol>
            </div>
          </div>
        </div>

        {/* Competitive Analysis Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">2.3 User Research</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">Competitive Analysis</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Assessing market solutions to build a more differentiated and impactful product.
          </p>

          {/* Platforms Studied */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-8">Platforms Studied:</h2>
            
            <div className="flex gap-16 items-center justify-start">
              {/* TATA 1mg */}
              <div className="flex flex-col items-center">
                <img 
                  src={tata1mgLogo} 
                  alt="TATA 1mg" 
                  className="w-24 h-24 mb-3"
                />
                <span className="text-gray-400 text-lg">TATA 1mg</span>
              </div>

              {/* PharmEasy */}
              <div className="flex flex-col items-center">
                <img 
                  src={pharmEasyLogo} 
                  alt="PharmEasy" 
                  className="w-24 h-24 mb-3"
                />
                <span className="text-gray-400 text-lg">PharmEasy</span>
              </div>
            </div>
          </div>

          {/* Analysis Snapshot */}
          <div>
            <h2 className="text-2xl font-bold mb-8">Analysis Snapshot:</h2>
            
            <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left p-6 font-bold text-xl">Areas</th>
                    <th className="text-left p-6 font-bold text-xl border-l-2 border-gray-300">TATA 1mg</th>
                    <th className="text-left p-6 font-bold text-xl border-l-2 border-gray-300">PharmEasy</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400 font-medium">PRICING</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Discounts change at checkout</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Prices shift, hidden fees</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400 font-medium">PAYMENT</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Charged before stock check</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Order taken without stock</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400 font-medium">STOCK</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Items cancel later</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Available → cancelled</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400 font-medium">DELIVERY</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Promised time not met</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Express delayed</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400 font-medium">TRACKING</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">No clear updates</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Status unclear or wrong</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400 font-medium">CONTROL</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Cancel & reorder loops</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">No easy edit/ cancel</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400 font-medium">SUPPORT</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Slow, repetitive replies</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Hard to reach, no fix</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-400 font-medium">QUALITY</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Wrong/damaged items</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Wrong meds/ tests</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* User Pain Points Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">2.4 User Research</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">User Pain Points</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Pinpointing user frustrations to create clearer, simpler, and more reliable experiences.
          </p>

          {/* Critical flow Issues */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Critical flow Issues:</h2>
            
            <div className="p-8 border-2 border-gray-300 rounded-3xl bg-white">
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-2">1. Payment Before Validation</h3>
                  <p className="text-lg text-gray-400">
                    Orders are charged before stock, serviceability, or doctor availability is confirmed. Later cancellation creates anxiety and strong trust damage.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">2. Pre-Consultation Trust Barrier</h3>
                  <p className="text-lg text-gray-400">
                    Concerns about medical data privacy, doctor delays, and incorrect information submission.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Overall Experience Issues */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Overall Experience Issues:</h2>
            
            <div className="p-8 border-2 border-gray-300 rounded-3xl bg-white">
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-2">3. Loss of User Control</h3>
                  <p className="text-lg text-gray-400">
                    No easy cancel, edit, or retry options after order placement. System feels rigid and insensitive.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">4. Unreliable Lab Test Fulfilment</h3>
                  <p className="text-lg text-gray-400">
                    Lab tests frequently cancelled or delayed after showing availability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Problem to Opportunity Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">2.5 User Research</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">Problem to Opportunity</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Reframing user challenges into focused and solution-driven questions
          </p>

          {/* Problem Statements */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Problem Statements:</h2>
            
            <div className="p-8 border-2 border-gray-300 rounded-3xl bg-white">
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-2">1. Problem 01</h3>
                  <p className="text-lg text-gray-400">
                    Payment is captured before feasibility is confirmed, breaking trust at checkout.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">2. Problem 02</h3>
                  <p className="text-lg text-gray-400">
                    Users feel anxious sharing sensitive details without transparency or control.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">3. Problem 03</h3>
                  <p className="text-lg text-gray-400">
                    Users lose control after placing orders while the system retains authority.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">4. Problem 04</h3>
                  <p className="text-lg text-gray-400">
                    Lab tests appear available without validation, causing cancellations and distrust.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* HMW Statements */}
          <div>
            <h2 className="text-2xl font-bold mb-6">HMW Statements:</h2>
            
            <div className="p-8 border-2 border-gray-300 rounded-3xl bg-white">
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-2">1. Statement 01</h3>
                  <p className="text-lg text-gray-400">
                    How might we validate orders fully before capturing payment?
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">2. Statement 02</h3>
                  <p className="text-lg text-gray-400">
                    How might we design transparent pre-consultations ensuring safety, confidence, control?
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">3. Statement 03</h3>
                  <p className="text-lg text-gray-400">
                    How might we give users flexible control after placing an order?
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">4. Statement 04</h3>
                  <p className="text-lg text-gray-400">
                    How might we ensure only feasible lab tests are shown before booking?
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ideations Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">2.6 User Research</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">Ideations</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Reframing user challenges into focused and solution-driven questions
          </p>

          {/* Ideation direction 01 */}
          <div className="mb-10">
            <h2 className="text-xl font-bold mb-6">Ideation direction 01 :</h2>
            
            <div className="p-8 border-2 border-gray-300 rounded-3xl bg-white">
              <ol className="space-y-6 text-gray-500">
                <li>
                  <h3 className="text-lg font-bold text-black mb-1">1. Live Delivery Status Tags</h3>
                  <p className="text-base">Show dynamic status badge on product thumbnail + order page</p>
                </li>
                <li>
                  <h3 className="text-lg font-bold text-black mb-1">2. Address- Specific Timeline Alerts</h3>
                  <p className="text-base">Proactively inform users about delays during high demand.</p>
                </li>
                <li>
                  <h3 className="text-lg font-bold text-black mb-1">3. Real-Time Distance Indicator</h3>
                  <p className="text-base">Show "- km away" or ETA during Out for Delivery stage</p>
                </li>
              </ol>
            </div>
          </div>

          {/* Ideation direction 02 */}
          <div className="mb-10">
            <h2 className="text-xl font-bold mb-6">Ideation direction 02 :</h2>
            
            <div className="p-8 border-2 border-gray-300 rounded-3xl bg-white">
              <ol className="space-y-6 text-gray-500">
                <li>
                  <h3 className="text-lg font-bold text-black mb-1">1. Flexible & Predictable Scheduling</h3>
                  <p className="text-base">Offer multiple time slots to increase control and confidence in doctor availability.</p>
                </li>
                <li>
                  <h3 className="text-lg font-bold text-black mb-1">2. Visible Privacy Assurance</h3>
                  <p className="text-base">Add clear security indicators near medical and payment inputs to reinforce data protection.</p>
                </li>
                <li>
                  <h3 className="text-lg font-bold text-black mb-1">3. Calm & Reassuring Interface</h3>
                  <p className="text-base">Design a clean, minimal interface using soft colors and clear spacing for reduced anxiety</p>
                </li>
              </ol>
            </div>
          </div>

          {/* Ideation direction 03 */}
          <div className="mb-10">
            <h2 className="text-xl font-bold mb-6">Ideation direction 03:</h2>
            
            <div className="p-8 border-2 border-gray-300 rounded-3xl bg-white">
              <ol className="space-y-6 text-gray-500">
                <li>
                  <h3 className="text-lg font-bold text-black mb-1">1. Easy Cancellation Flow</h3>
                  <p className="text-base">Allow users to cancel orders with minimal friction if plans change.</p>
                </li>
                <li>
                  <h3 className="text-lg font-bold text-black mb-1">2. Address Flexibility</h3>
                  <p className="text-base">Enable limited address updates during the "Out for Delivery" stage where feasible.</p>
                </li>
                <li>
                  <h3 className="text-lg font-bold text-black mb-1">3. Real-Time Delivery Visibility</h3>
                  <p className="text-base">Show live distance or estimated arrival time to keep users informed and reassured.</p>
                </li>
              </ol>
            </div>
          </div>

          {/* Ideation direction 04 */}
          <div>
            <h2 className="text-xl font-bold mb-6">Ideation direction 04:</h2>
            
            <div className="p-8 border-2 border-gray-300 rounded-3xl bg-white">
              <ol className="space-y-6 text-gray-500">
                <li>
                  <h3 className="text-lg font-bold text-black mb-1">1. Feasibility-Filtered Lab Listings</h3>
                  <p className="text-base">Show only serviceable tests.</p>
                </li>
                <li>
                  <h3 className="text-lg font-bold text-black mb-1">2. Transparent Fulfilment Disclosure</h3>
                  <p className="text-base">Clearly mark what is available/unavailable.</p>
                </li>
                <li>
                  <h3 className="text-lg font-bold text-black mb-1">3. Transparent Fulfilment Disclosure</h3>
                  <p className="text-base">Real-time stage cancellations.</p>
                </li>
                <li>
                  <h3 className="text-lg font-bold text-black mb-1">4. Early PIN Code Validation</h3>
                  <p className="text-base">Add urgency clarity for limited slots.</p>
                </li>
              </ol>
            </div>
          </div>
        </div>

        {/* Typography Choice Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">3.1 Style Design</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">Typography Choice</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Establishing a clear typographic system for structured and accessible communication
          </p>

          {/* Font Family Box */}
          <div className="p-8 bg-gray-50 rounded-3xl mb-12">
            <p className="text-xl mb-4">
              <span className="font-bold">Font Family:</span> <span className="text-gray-500">Inter</span>
            </p>
            <p className="text-xl">
              <span className="font-bold">Reason:</span> <span className="text-gray-500">Selected for its exceptional screen readability and modern clarity.</span>
            </p>
          </div>

          {/* Font Scale */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Font Scale:</h2>
            
            <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left p-6 font-bold">Style name</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Size</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Weight</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Extra Large</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">20px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">600</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Primary heading text</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Large</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">18px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">500</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Secondary heading text</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Medium Strong</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">16px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">600</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Primary content text</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Medium</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">16px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">500</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Secondary content text</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-400">Small</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">14px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">500</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Secondary or supporting text</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Specific Font Scale */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Specific Font Scale:</h2>
            
            <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left p-6 font-bold">Style name</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Size</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Weight</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Final Price</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">26px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">700</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Final Payable amount</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-400">Offer / discount</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">26px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">600</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Offer & discount value</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Color Choice Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">3.2 Style Design</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">Color Choice</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Establishing meaningful color roles to enhance clarity and user guidance
          </p>

          {/* Brand color */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Brand color:</h2>
            
            <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left p-6 font-bold">Style name</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Color</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Hex code</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-6 text-gray-400">Brand color</td>
                    <td className="p-6 border-l-2 border-gray-300">
                      <div className="w-12 h-12 rounded-lg" style={{backgroundColor: '#2758BA'}}></div>
                    </td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">#2758BA</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Primary Action color</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Outline color */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Outline color:</h2>
            
            <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left p-6 font-bold">Style name</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Color</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Hex code</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Outline color 01</td>
                    <td className="p-6 border-l-2 border-gray-300">
                      <div className="w-12 h-12 rounded-lg border border-gray-300" style={{backgroundColor: '#E4E4E4'}}></div>
                    </td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">#E4E4E4</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Outline Primary</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-400">Outline color 02</td>
                    <td className="p-6 border-l-2 border-gray-300">
                      <div className="w-12 h-12 rounded-lg border border-gray-300" style={{backgroundColor: '#F3F3F3'}}></div>
                    </td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">#F3F3F3</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Outline Secondary</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Surface color */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Surface color:</h2>
            
            <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left p-6 font-bold">Style name</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Color</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Hex code</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Surface color 01</td>
                    <td className="p-6 border-l-2 border-gray-300">
                      <div className="w-12 h-12 rounded-lg border border-gray-300" style={{backgroundColor: '#F8F8F8'}}></div>
                    </td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">#F8F8F8</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Surface Primary</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-400">Surface color 02</td>
                    <td className="p-6 border-l-2 border-gray-300">
                      <div className="w-12 h-12 rounded-lg border border-gray-300" style={{backgroundColor: '#F2F7FF'}}></div>
                    </td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">#F2F7FF</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Surface Secondary</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Typography color */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Typography color:</h2>
            
            <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left p-6 font-bold">Style name</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Color</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Hex code</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Text color 01</td>
                    <td className="p-6 border-l-2 border-gray-300">
                      <div className="w-12 h-12 rounded-lg" style={{backgroundColor: '#1C2322'}}></div>
                    </td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">#1C2322</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Primary text</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Text color 02</td>
                    <td className="p-6 border-l-2 border-gray-300">
                      <div className="w-12 h-12 rounded-lg border border-gray-300" style={{backgroundColor: '#ACAEAD'}}></div>
                    </td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">#ACAEAD</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Secondary text</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Text color 03</td>
                    <td className="p-6 border-l-2 border-gray-300">
                      <div className="w-12 h-12 rounded-lg" style={{backgroundColor: '#077D2F'}}></div>
                    </td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">#077D2F</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Success text</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-400">Text color 04</td>
                    <td className="p-6 border-l-2 border-gray-300">
                      <div className="w-12 h-12 rounded-lg" style={{backgroundColor: '#E53935'}}></div>
                    </td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">#E53935</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Error / Alert text</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Spacing System Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">3.3 Style Design</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">Spacing System</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Establishing a consistent spacing scale to create balance and visual rhythm
          </p>

          {/* Vertical Spacing */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Vertical Spacing (Y-axis):</h2>
            
            <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left p-6 font-bold">Space</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Use</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">40px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Primary section to section</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">32px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Related items within same section</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">16px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">App upper nav Bar to Content, Section heading to content</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">10px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Visual (Media) to Content</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">6px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Heading to Supporting Text</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-400">16px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Summary Content to Primary Button</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Horizontal Spacing */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Horizontal Spacing (X-axis):</h2>
            
            <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left p-6 font-bold">Space</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Use</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">12px, 14px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Icon to Label spacing</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">16px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Inter-card spacing (scrollable)</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-400">8px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Small Internal Spacing</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Border Radius & Shadow Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">3.4 Style Design</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">Border Radius & Shadow</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Defining depth and softness to create a modern and approachable interface
          </p>

          {/* Shadow */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Shadow :</h2>
            
            <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left p-6 font-bold">Value</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Blur, Spread</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Color</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-6 text-gray-400">X: 0<br/>Y: 2</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Blur: 8<br/>Spread: 0</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Color: Black<br/>Opacity: 6%</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Sub-menu upper nav bar</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Border Radius */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Border Radius:</h2>
            
            <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left p-6 font-bold">Radius</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Corner</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Use</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">8px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Top - L & R<br/>Bottom - L & R</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Filter chips<br/>Chips button</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">12px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Top - L & R<br/>Bottom - L & R</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Cards<br/>Border container</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">30px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Top - L & R<br/>Bottom - L & R</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Primary button<br/>Secondary button<br/>Search bar</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-400">20px</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Top - L & R</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Bottom Sheets</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* UI Components Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">3.5 Style Design</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">UI Components</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Designing reusable interface elements that ensure consistency across all screens
          </p>

          {/* Components */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Components:</h2>
            
            <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left p-6 font-bold">Component</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Variants</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Navigation</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">
                      1. Top Navigation Bar<br/>
                      2. Bottom Navigation bar
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Input</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">1. Search Bar</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Card</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">
                      1. Doctor Card<br/>
                      2. Medicine Card<br/>
                      3. Product Card<br/>
                      4. Feature Card<br/>
                      5. Category Card
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Chips</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">
                      1. Filter chips<br/>
                      2. Filter drop-down chips
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Selector</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">
                      1. Date Selector<br/>
                      2. Time Selector
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">Table</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">1. Price summary table</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-400">Button</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">
                      1. Contained button<br/>
                      2. Text Button<br/>
                      3. Icon button
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Illustration Style Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">3.6 Style Design</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">Illustration Style</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Defining a visual illustration language that enhances clarity and engagement
          </p>

          {/* Style Guidelines */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Style Guidelines:</h2>
            
            <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left p-6 font-bold">Dimension</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Texture</th>
                    <th className="text-left p-6 font-bold border-l-2 border-gray-300">Use</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-6 text-gray-400">3D</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Soft Clay</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Human body organs, medical visuals, health conditions</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-400">2D</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Soft Flat</td>
                    <td className="p-6 text-gray-400 border-l-2 border-gray-300">Products, UI graphics, categories, support visuals</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Layout & Navigation Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">3.7 Style Design</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">Layout & Navigation</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Structuring content and navigation to ensure clarity and ease of use
          </p>

          {/* Screen Layout Structure */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Screen Layout Structure:</h2>
            
            <div className="p-8 border-2 border-gray-300 rounded-3xl bg-white space-y-6">
              <div>
                <span className="font-bold">Device used: </span>
                <span className="text-gray-400">Android Compact</span>
              </div>
              <div>
                <span className="font-bold">Dimensions: </span>
                <span className="text-gray-400">412 * 917 px</span>
              </div>

              <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
                <table className="w-full">
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="p-6 font-bold">Gutter</td>
                      <td className="p-6 text-gray-400 border-l-2 border-gray-300">16px</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="p-6 font-bold">Margin</td>
                      <td className="p-6 text-gray-400 border-l-2 border-gray-300">16px</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="p-6 font-bold">Count</td>
                      <td className="p-6 text-gray-400 border-l-2 border-gray-300">Four (4)</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="p-6 font-bold">Type</td>
                      <td className="p-6 text-gray-400 border-l-2 border-gray-300">Stretch</td>
                    </tr>
                    <tr>
                      <td className="p-6 font-bold">Grid System</td>
                      <td className="p-6 text-gray-400 border-l-2 border-gray-300">Column</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Bottom Navigation Structure */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Bottom Navigation Structure :</h2>
            
            <div className="p-8 border-2 border-gray-300 rounded-3xl bg-white">
              {/* Navigation Visual */}
              <div className="mb-8">
                <div className="text-center text-sm text-gray-400 mb-4">100%</div>
                <div className="border-2 border-gray-300 rounded-2xl bg-white relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                    82.5px
                  </div>
                  <div className="pl-12 py-4">
                    <img src={navbarImage} alt="Bottom Navigation" className="w-full" />
                  </div>
                </div>
                <div className="flex justify-around mt-4 text-sm">
                  <div className="font-bold">Active State</div>
                  <div className="text-gray-400">Inactive State</div>
                </div>
              </div>

              <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
                <table className="w-full">
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="p-6 font-bold">Spacing</td>
                      <td className="p-6 text-gray-400 border-l-2 border-gray-300">Icon to Label: 6px</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="p-6 font-bold">Padding</td>
                      <td className="p-6 text-gray-400 border-l-2 border-gray-300">Top/Bottom: 18px<br/>Left/Right: 32px</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="p-6 font-bold">Align-items</td>
                      <td className="p-6 text-gray-400 border-l-2 border-gray-300">Center</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="p-6 font-bold">Justify-content</td>
                      <td className="p-6 text-gray-400 border-l-2 border-gray-300">Space - between</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="p-6 font-bold">Position</td>
                      <td className="p-6 text-gray-400 border-l-2 border-gray-300">Fixed (Bottom)</td>
                    </tr>
                    <tr>
                      <td className="p-6 font-bold">Z-Index</td>
                      <td className="p-6 text-gray-400 border-l-2 border-gray-300">Above Content</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* User Flows Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">4.1 Information Architecture</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">User Flows</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Visualizing the step-by-step journey users take to complete key tasks
          </p>

          {/* User Flow 01 */}
          <div className="mb-12 p-8 border-2 border-gray-300 rounded-3xl bg-white">
            <div className="mb-6">
              <img src={medicineFlow} alt="Medicine Flow" className="w-full" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">User Flow 01</h3>
              <p className="text-lg text-gray-400">Medicine Searching to Purchasing Flow</p>
            </div>
          </div>

          {/* User Flow 02 */}
          <div className="p-8 border-2 border-gray-300 rounded-3xl bg-white">
            <div className="mb-6">
              <img src={doctorFlow} alt="Doctor Flow" className="w-full" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">User Flow 02</h3>
              <p className="text-lg text-gray-400">Doctor Searching to Appointment booking Flow</p>
            </div>
          </div>
        </div>

        {/* SiteMap Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">4.2 Information Architecture</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">SiteMap</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Visualizing the app hierarchy to ensure logical navigation and clarity
          </p>

          {/* SiteMap Content */}
          <div className="p-8 border-2 border-gray-300 rounded-3xl bg-white space-y-12">
            {/* Doctor Appointment Flow */}
            <div className="grid grid-cols-[1fr_2fr] gap-8 items-start">
              <div className="flex justify-center">
                <img src={doctorInfoFlow} alt="Doctor Appointment Flow" className="w-auto h-auto" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Menu</h3>
                <p className="text-lg mb-4">Doctor Appointment</p>
                <h3 className="text-xl font-bold mb-2">Purpose</h3>
                <ol className="list-decimal list-inside space-y-2 text-lg">
                  <li>The Flow aligns with real-world consultation behavior</li>
                  <li>Ensures clarity before payment and final booking</li>
                </ol>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200"></div>

            {/* Home Menu Flow */}
            <div className="grid grid-cols-[1fr_2fr] gap-8 items-start">
              <div className="flex justify-center">
                <img src={homeMenuFlow} alt="Home Menu Flow" className="w-auto h-auto" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Menu</h3>
                <p className="text-lg mb-4">Home Menu</p>
                <h3 className="text-xl font-bold mb-2">Purpose</h3>
                <ol className="list-decimal list-inside space-y-2 text-lg">
                  <li>Main point in arranging Common health services for quick access</li>
                  <li>Prioritizes quick access to high- frequency actions</li>
                </ol>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200"></div>

            {/* Doctor Menu Flow */}
            <div className="grid grid-cols-[1fr_2fr] gap-8 items-start">
              <div className="flex justify-center">
                <img src={doctorMenuFlow} alt="Doctor Menu Flow" className="w-auto h-auto" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Menu</h3>
                <p className="text-lg mb-4">Doctor menu</p>
                <h3 className="text-xl font-bold mb-2">Purpose</h3>
                <ol className="list-decimal list-inside space-y-2 text-lg">
                  <li>Organises doctor search with guided and open browsing.</li>
                  <li>Blends quick access, personal suggestions, and filters</li>
                </ol>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200"></div>

            {/* Medicine Purchase Flow */}
            <div className="grid grid-cols-[1fr_2fr] gap-8 items-start">
              <div className="flex justify-center">
                <img src={medicinePurchaseFlow} alt="Medicine Purchase Flow" className="w-auto h-auto" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Menu</h3>
                <p className="text-lg mb-4">Medicine Purchase</p>
                <h3 className="text-xl font-bold mb-2">Purpose</h3>
                <ol className="list-decimal list-inside space-y-2 text-lg">
                  <li>Showcases medicine details in a clear, trust-led buying flow.</li>
                  <li>Builds user confidence before order with stable info and reviews.</li>
                </ol>
              </div>
            </div>
          </div>
        </div>

        {/* Low Fidelity Wireframes Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">4.3 Information Architecture</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">Low Fidelity Wire-frames</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-12">
            Exploring structural layouts to validate flow, hierarchy, and screen composition
          </p>

          {/* Layout & Structure Section */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Layout & Structure</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              The low-fidelity wireframes defined the structural layout and content hierarchy of <span className="font-semibold">primary navigation</span>. This stage validated screen flow before committing to personality and visual finesse.
            </p>
          </div>

          {/* Wireframes Grid - Home and Doctor Menu */}
          <div className="grid grid-cols-2 gap-6 mb-12">
            {/* Home Menu */}
            <div className="border-2 border-gray-300 rounded-3xl bg-white p-6">
              <div className="mb-4">
                <img src={wireframeHome} alt="Home Menu Wireframe" className="w-full" />
              </div>
              <div className="text-center">
                <p className="text-xl font-bold">Menu</p>
                <p className="text-lg text-gray-400">Home Menu</p>
              </div>
            </div>

            {/* Doctor Menu */}
            <div className="border-2 border-gray-300 rounded-3xl bg-white p-6">
              <div className="mb-4">
                <img src={wireframeDoctor} alt="Doctor Menu Wireframe" className="w-full" />
              </div>
              <div className="text-center">
                <p className="text-xl font-bold">Menu</p>
                <p className="text-lg text-gray-400">Doctor Menu</p>
              </div>
            </div>
          </div>

          {/* Medicine Purchase Menu - Default and Scrolled */}
          <div className="grid grid-cols-2 gap-6 mb-12">
            {/* Default View */}
            <div className="border-2 border-gray-300 rounded-3xl bg-white p-6">
              <div className="mb-4">
                <img src={wireframeMedicineDefault} alt="Medicine Purchase Default View" className="w-full" />
              </div>
              <div className="text-center">
                <p className="text-lg text-gray-400 mb-2">Default View</p>
                <p className="text-xl font-bold">Menu</p>
                <p className="text-lg text-gray-400">Medicine Purchase Menu</p>
              </div>
            </div>

            {/* Scrolled View */}
            <div className="border-2 border-gray-300 rounded-3xl bg-white p-6">
              <div className="mb-4">
                <img src={wireframeMedicineScrolled} alt="Medicine Purchase Scrolled View" className="w-full" />
              </div>
              <div className="text-center">
                <p className="text-lg text-gray-400 mb-2">Scrolled View</p>
                <p className="text-xl font-bold">Menu</p>
                <p className="text-lg text-gray-400">Medicine Purchase Menu</p>
              </div>
            </div>
          </div>

          {/* Doctor Appointment Menu - Default and Scrolled */}
          <div className="grid grid-cols-2 gap-6">
            {/* Default View */}
            <div className="border-2 border-gray-300 rounded-3xl bg-white p-6">
              <div className="mb-4">
                <img src={wireframeDoctorApptDefault} alt="Doctor Appointment Default View" className="w-full" />
              </div>
              <div className="text-center">
                <p className="text-lg text-gray-400 mb-2">Default View</p>
                <p className="text-xl font-bold">Menu</p>
                <p className="text-lg text-gray-400">Doctor Appointment Menu</p>
              </div>
            </div>

            {/* Scrolled View */}
            <div className="border-2 border-gray-300 rounded-3xl bg-white p-6">
              <div className="mb-4">
                <img src={wireframeDoctorApptScrolled} alt="Doctor Appointment Scrolled View" className="w-full" />
              </div>
              <div className="text-center">
                <p className="text-lg text-gray-400 mb-2">Scrolled View</p>
                <p className="text-xl font-bold">Menu</p>
                <p className="text-lg text-gray-400">Doctor Appointment Menu</p>
              </div>
            </div>
          </div>
        </div>

        {/* Core UI Screens Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">5.1 Visual Design</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">Core UI Screens</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-16">
            Everything has been planned to ensure they interact with the product
          </p>

          {/* Screens Table */}
          <div className="border-2 border-gray-300 rounded-3xl overflow-hidden bg-white">
            <table className="w-full border-collapse">
              <tbody>
                {/* Screen 1: Home */}
                <tr className="border-b-2 border-gray-300">
                  <td className="p-8 align-top w-1/2">
                    <div className="flex justify-center">
                      <img src={hifiHome} alt="Home Screen" className="max-w-full h-auto" />
                    </div>
                  </td>
                  <td className="p-8 align-top w-1/2 border-l-2 border-gray-300">
                    <div className="mb-4">
                      <p className="text-xl font-semibold mb-1">Menu</p>
                      <p className="text-lg text-gray-400">Home menu</p>
                    </div>
                    <div>
                      <p className="text-xl font-semibold mb-1">Purpose</p>
                      <p className="text-lg text-gray-400">
                        The Home screen highlights essential health actions for quick access and reduced decision time. A clean, structured layout ensures easy scanning and smooth navigation across categories.
                      </p>
                    </div>
                  </td>
                </tr>

                {/* Screen 2: Doctor's */}
                <tr className="border-b-2 border-gray-300">
                  <td className="p-8 align-top">
                    <div className="flex justify-center">
                      <img src={hifiDoctorList} alt="Doctor List Screen" className="max-w-full h-auto" />
                    </div>
                  </td>
                  <td className="p-8 align-top border-l-2 border-gray-300">
                    <div className="mb-4">
                      <p className="text-xl font-semibold mb-1">Menu</p>
                      <p className="text-lg text-gray-400">Doctor's Menu</p>
                    </div>
                    <div>
                      <p className="text-xl font-semibold mb-1">Purpose</p>
                      <p className="text-lg text-gray-400">
                        The Doctors screen builds trust through verified indicators and clear credentials, helping users choose confidently. Quick actions and structured filters enable fast comparison and seamless booking.
                      </p>
                    </div>
                  </td>
                </tr>

                {/* Screen 3: Profile */}
                <tr className="border-b-2 border-gray-300">
                  <td className="p-8 align-top">
                    <div className="flex justify-center">
                      <img src={hifiProfile} alt="Profile Screen" className="max-w-full h-auto" />
                    </div>
                  </td>
                  <td className="p-8 align-top border-l-2 border-gray-300">
                    <div className="mb-4">
                      <p className="text-xl font-semibold mb-1">Menu</p>
                      <p className="text-lg text-gray-400">User's Profile Menu</p>
                    </div>
                    <div>
                      <p className="text-xl font-semibold mb-1">Purpose</p>
                      <p className="text-lg text-gray-400">
                        The Profile screen shows personal details, address, and order history in one place. Quick settings, privacy, and support options make account management simple and clear.
                      </p>
                    </div>
                  </td>
                </tr>

                {/* Screen 4: Book Appointment */}
                <tr className="border-b-2 border-gray-300">
                  <td className="p-8 align-top">
                    <div className="flex justify-center">
                      <img src={hifiBookAppointment} alt="Book Appointment Screen" className="max-w-full h-auto" />
                    </div>
                  </td>
                  <td className="p-8 align-top border-l-2 border-gray-300">
                    <div className="mb-4">
                      <p className="text-xl font-semibold mb-1">Menu</p>
                      <p className="text-lg text-gray-400">Doctor Appointment Menu</p>
                    </div>
                    <div>
                      <p className="text-xl font-semibold mb-1">Purpose</p>
                      <p className="text-lg text-gray-400">
                        The Appointment screen shows doctor details, trust info, and call options for easy booking. Clear date selection, secure notes, and simple payment make the process quick and smooth.
                      </p>
                    </div>
                  </td>
                </tr>

                {/* Screen 5: Medicine Purchase */}
                <tr>
                  <td className="p-8 align-top">
                    <div className="flex justify-center">
                      <img src={hifiMedicine} alt="Medicine Purchase Screen" className="max-w-full h-auto" />
                    </div>
                  </td>
                  <td className="p-8 align-top border-l-2 border-gray-300">
                    <div className="mb-4">
                      <p className="text-xl font-semibold mb-1">Menu</p>
                      <p className="text-lg text-gray-400">Medicine Purchase Menu</p>
                    </div>
                    <div>
                      <p className="text-xl font-semibold mb-1">Purpose</p>
                      <p className="text-lg text-gray-400">
                        The Medicine screen shows fast delivery, ratings, and clear product info for quick choice. Easy address, time slot, and secure checkout make buying simple and smooth.
                      </p>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* End-to-End Flows Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">5.2 Information/Design</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">End-to-End Flows</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 mb-16">
            Interactions and flows that make entry
          </p>

          {/* User Flow 01: Medicine Searching and Purchasing Flow */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8">User Flow 01:<br/>Medicine Searching and Purchasing Flow</h2>
            
            {/* Flow screens container - Side by side layout */}
            <div className="space-y-12">
              {/* Row 1: Medicine Search → Medicine List */}
              <div className="flex items-center justify-center gap-8">
                <div className="flex flex-col items-center" style={{width: '350px'}}>
                  <div className="border-2 border-gray-300 rounded-3xl bg-white p-4 mb-4 flex items-center justify-center" style={{width: '350px', height: '900px'}}>
                    <img src={flowMedicineSearch} alt="Medicine Search Screen" style={{width: '260px', height: 'auto'}} />
                  </div>
                  <p className="text-center text-lg text-gray-400">Medicine Search<br/>Screen</p>
                </div>
                <ArrowRight className="w-12 h-12 text-gray-400 flex-shrink-0" />
                <div className="flex flex-col items-center" style={{width: '350px'}}>
                  <div className="border-2 border-gray-300 rounded-3xl bg-white p-4 mb-4 flex items-center justify-center" style={{width: '350px', height: '900px'}}>
                    <img src={flowMedicineList} alt="Medicine List Screen" style={{width: '260px', height: 'auto'}} />
                  </div>
                  <p className="text-center text-lg text-gray-400">Medicine List<br/>Screen</p>
                </div>
              </div>

              {/* Arrow down from Medicine List */}
              <div className="flex justify-center">
                <ArrowDown className="w-12 h-12 text-gray-400" style={{marginLeft: '360px'}} />
              </div>

              {/* Row 2: Medicine Detail ← Order Summary */}
              <div className="flex items-center justify-center gap-8 flex-row-reverse">
                <div className="flex flex-col items-center" style={{width: '350px'}}>
                  <div className="border-2 border-gray-300 rounded-3xl bg-white p-4 mb-4 flex items-center justify-center" style={{width: '350px', height: '900px'}}>
                    <img src={flowMedicineDetail} alt="Medicine Detail Screen" style={{width: '260px', height: 'auto'}} />
                  </div>
                  <p className="text-center text-lg text-gray-400">Result shown<br/>Screen</p>
                </div>
                <ArrowRight className="w-12 h-12 text-gray-400 flex-shrink-0 rotate-180" />
                <div className="flex flex-col items-center" style={{width: '350px'}}>
                  <div className="border-2 border-gray-300 rounded-3xl bg-white p-4 mb-4 flex items-center justify-center" style={{width: '350px', height: '900px'}}>
                    <img src={flowOrderSummary} alt="Order Summary Screen" style={{width: '260px', height: 'auto'}} />
                  </div>
                  <p className="text-center text-lg text-gray-400">Shopping Cart<br/>Screen</p>
                </div>
              </div>

              {/* Arrow down from Order Summary */}
              <div className="flex justify-center">
                <ArrowDown className="w-12 h-12 text-gray-400" style={{marginRight: '360px'}} />
              </div>

              {/* Row 3: Payment → Order Confirmed */}
              <div className="flex items-center justify-center gap-8">
                <div className="flex flex-col items-center" style={{width: '350px'}}>
                  <div className="border-2 border-gray-300 rounded-3xl bg-white p-4 mb-4 flex items-center justify-center" style={{width: '350px', height: '900px'}}>
                    <img src={flowPayment} alt="Payment Screen" style={{width: '260px', height: 'auto'}} />
                  </div>
                  <p className="text-center text-lg text-gray-400">Payment<br/>Screen</p>
                </div>
                <ArrowRight className="w-12 h-12 text-gray-400 flex-shrink-0" />
                <div className="flex flex-col items-center" style={{width: '350px'}}>
                  <div className="border-2 border-gray-300 rounded-3xl bg-white p-4 mb-4 flex items-center justify-center" style={{width: '350px', height: '900px'}}>
                    <img src={flowOrderConfirmed} alt="Order Confirmed Screen" style={{width: '260px', height: 'auto'}} />
                  </div>
                  <p className="text-center text-lg text-gray-400">Address<br/>Screen</p>
                </div>
              </div>

              {/* Arrow from Address Screen to Track Order */}
              <div className="flex justify-center items-start" style={{marginLeft: '372px'}}>
                <div className="flex flex-col items-center">
                  <ArrowDown className="w-12 h-12 text-gray-400 mb-6" />
                </div>
              </div>

              {/* Row 4: Track Order */}
              <div className="flex items-center justify-center" style={{marginLeft: '372px'}}>
                <div className="flex flex-col items-center" style={{width: '350px'}}>
                  <div className="border-2 border-gray-300 rounded-3xl bg-white p-4 mb-4 flex items-center justify-center" style={{width: '350px', height: '900px'}}>
                    <img src={flowTrackOrder} alt="Track Order Screen" style={{width: '260px', height: 'auto'}} />
                  </div>
                  <p className="text-center text-lg text-gray-400">Track Order<br/>Screen</p>
                </div>
              </div>
            </div>
          </div>

          {/* User Flow 02: Doctor appointment booking Flow */}
          <div>
            <h2 className="text-2xl font-bold mb-8">User Flow 02:<br/>Doctor appointment booking Flow</h2>
            
            {/* Flow screens container */}
            <div className="space-y-12">
              {/* Row 1: Home/Search → Doctor List */}
              <div className="flex items-center justify-center gap-8">
                <div className="flex flex-col items-center" style={{width: '350px'}}>
                  <div className="border-2 border-gray-300 rounded-3xl bg-white p-4 mb-4 flex items-center justify-center" style={{width: '350px', height: '900px'}}>
                    <img src={hifiHome} alt="Home Search Screen" style={{width: '260px', height: 'auto'}} />
                  </div>
                  <p className="text-center text-lg text-gray-400">Home Search<br/>Screen</p>
                </div>
                <ArrowRight className="w-12 h-12 text-gray-400 flex-shrink-0" />
                <div className="flex flex-col items-center" style={{width: '350px'}}>
                  <div className="border-2 border-gray-300 rounded-3xl bg-white p-4 mb-4 flex items-center justify-center" style={{width: '350px', height: '900px'}}>
                    <img src={hifiDoctorList} alt="Doctor List Screen" style={{width: '260px', height: 'auto'}} />
                  </div>
                  <p className="text-center text-lg text-gray-400">Doctor List<br/>Screen</p>
                </div>
              </div>

              {/* Arrow down from Doctor List */}
              <div className="flex justify-center">
                <ArrowDown className="w-12 h-12 text-gray-400" style={{marginLeft: '360px'}} />
              </div>

              {/* Row 2: Consultation Completed ← Book Appointment */}
              <div className="flex items-center justify-center gap-8 flex-row-reverse">
                <div className="flex flex-col items-center" style={{width: '350px'}}>
                  <div className="border-2 border-gray-300 rounded-3xl bg-white p-4 mb-4 flex items-center justify-center" style={{width: '350px', height: '900px'}}>
                    <img src={hifiBookAppointment} alt="Book Appointment Screen" style={{width: '260px', height: 'auto'}} />
                  </div>
                  <p className="text-center text-lg text-gray-400">Book Appointment<br/>Screen</p>
                </div>
                <ArrowRight className="w-12 h-12 text-gray-400 flex-shrink-0 rotate-180" />
                <div className="flex flex-col items-center" style={{width: '350px'}}>
                  <div className="border-2 border-gray-300 rounded-3xl bg-white p-4 mb-4 flex items-center justify-center" style={{width: '350px', height: '900px'}}>
                    <img src={hifiConsultationCompleted} alt="Consultation Completed Screen" style={{width: '260px', height: 'auto'}} />
                  </div>
                  <p className="text-center text-lg text-gray-400">Consultation Completed<br/>Screen</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Summary Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">6.1 Design Impact</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-6">Impact Summary</h1>
          
          {/* Subtitle */}
          <p className="text-2xl text-gray-400 leading-relaxed">
            Improved healthcare accessibility and user confidence by reducing friction, increasing transparency, and streamlining critical health journeys—resulting in faster decisions, lower stress, and a more trustworthy digital care experience.
          </p>
        </div>

        {/* Key Outcomes Section */}
        <div className="mt-20">
          {/* Section Label */}
          <div className="inline-block mb-8">
            <div className="px-6 py-3 border-2 border-gray-300 rounded-full">
              <span className="text-xl">6.2 Design Impact</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl font-bold mb-12">Key Outcomes</h1>
          
          {/* Outcomes List */}
          <div className="space-y-8">
            <div className="flex gap-4">
              <span className="text-3xl text-gray-400 flex-shrink-0">1.</span>
              <p className="text-3xl text-gray-400">Reduced cognitive load through clearer navigation</p>
            </div>
            
            <div className="flex gap-4">
              <span className="text-3xl text-gray-400 flex-shrink-0">2.</span>
              <p className="text-3xl text-gray-400">Improved trust among users across the app</p>
            </div>
            
            <div className="flex gap-4">
              <span className="text-3xl text-gray-400 flex-shrink-0">3.</span>
              <p className="text-3xl text-gray-400">Doctor appointment and Medicine buying flow made simple and safe.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}