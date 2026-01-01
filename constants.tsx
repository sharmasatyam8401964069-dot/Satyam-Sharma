
import React from 'react';
import { Settings, Wind, Refrigerator, Disc, Microwave, ShieldCheck, Clock, CheckCircle2, IndianRupee, MapPin, Truck } from 'lucide-react';

export const SERVICES = [
  {
    id: 'ac',
    title: 'AC Repair & Service',
    description: 'We repair all types of air conditioners including split, window, and inverter ACs. Our services include gas refilling, cooling issue fixes, installation, and regular maintenance.',
    icon: <Wind className="w-8 h-8 text-blue-600" />,
    imageUrl: 'https://images.unsplash.com/photo-1631548231169-e74402927282?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'washing',
    title: 'Washing Machine Repair',
    description: 'Complete repair solutions for top-load, front-load, and semi-automatic washing machines. We fix motor issues, drum problems, leakage, and electronic faults.',
    icon: <Disc className="w-8 h-8 text-blue-600" />,
    imageUrl: 'https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'fridge',
    title: 'Refrigerator Repair',
    description: 'Get fast solutions for cooling issues, compressor faults, thermostat problems, and gas leakage for all refrigerator brands.',
    icon: <Refrigerator className="w-8 h-8 text-blue-600" />,
    imageUrl: 'https://images.unsplash.com/photo-1571175432270-01c2d825973b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'microwave',
    title: 'Microwave Oven Repair',
    description: 'Professional microwave repair for heating issues, display problems, and power failures.',
    icon: <Microwave className="w-8 h-8 text-blue-600" />,
    imageUrl: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&q=80&w=800'
  }
];

export const WHY_CHOOSE_US = [
  { text: 'Same-Day Doorstep Service', icon: <Clock className="w-5 h-5 text-green-500" /> },
  { text: 'Experienced & Trained Technicians', icon: <Settings className="w-5 h-5 text-green-500" /> },
  { text: 'Affordable & Transparent Pricing', icon: <IndianRupee className="w-5 h-5 text-green-500" /> },
  { text: 'Genuine Spare Parts', icon: <ShieldCheck className="w-5 h-5 text-green-500" /> },
  { text: 'Service Warranty Available', icon: <CheckCircle2 className="w-5 h-5 text-green-500" /> },
  { text: 'All Major Brands Supported', icon: <CheckCircle2 className="w-5 h-5 text-green-500" /> }
];

export const STEPS = [
  { title: 'Call or Book Online', description: 'Schedule your repair via call or website' },
  { title: 'Technician Visit', description: 'Expert technician arrives at your doorstep' },
  { title: 'Inspection & Price', description: 'Detailed diagnosis and transparent quote' },
  { title: 'Quick Repair', description: 'Fast fixing with quality components' },
  { title: 'Testing & Support', description: 'Thorough testing and post-service care' }
];

export const BRANDS = [
  'LG', 'Samsung', 'Whirlpool', 'IFB', 'Bosch', 'Panasonic', 
  'Godrej', 'Haier', 'Voltas', 'Blue Star', 'Daikin'
];

export const AREAS = [
  'Adajan', 'Vesu', 'Varachha', 'Dindoli', 'Katargam', 
  'Nanpura', 'Udhna', 'City Light'
];

export const FAQS = [
  {
    question: "Do you provide same-day service?",
    answer: "Yes, we offer same-day service depending on technician availability. We prioritize urgent repairs to ensure your comfort."
  },
  {
    question: "Are your charges transparent?",
    answer: "Absolutely. We provide a full inspection and inform you about the cost before starting any repair. No hidden fees."
  },
  {
    question: "Do you provide warranty?",
    answer: "Yes, warranty is available on selected repairs and spare parts. We stand by the quality of our work."
  }
];
