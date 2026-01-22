import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { Button } from './Button';
import { Card } from './Card';
import { Upload, CheckCircle, Shield, Award } from 'lucide-react';

export function CaregiverOnboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    qualification: '',
    experience: '',
    languages: '',
    specialization: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#FAFBFC]">
        <Header />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-[#68D391] to-[#7ED8C9] rounded-full mb-6 shadow-lg">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl mb-4">Application Submitted!</h1>
            <p className="text-xl text-[#718096]">
              Thank you for joining CareConnect's caregiver network
            </p>
          </div>

          <Card className="mb-6">
            <h2 className="text-2xl mb-6">What's Next?</h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#E8F4FD] flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-semibold text-[#4A90E2]">1</span>
                </div>
                <div>
                  <h3 className="text-lg mb-1">Document Verification (1-2 days)</h3>
                  <p className="text-sm text-[#718096]">
                    Our team will verify your credentials and documents
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#E8F4FD] flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-semibold text-[#4A90E2]">2</span>
                </div>
                <div>
                  <h3 className="text-lg mb-1">Background Check (2-3 days)</h3>
                  <p className="text-sm text-[#718096]">
                    Police verification and background screening process
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#E8F4FD] flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-semibold text-[#4A90E2]">3</span>
                </div>
                <div>
                  <h3 className="text-lg mb-1">Orientation Session</h3>
                  <p className="text-sm text-[#718096]">
                    Online training on platform usage and service standards
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#E8F4FD] flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-semibold text-[#4A90E2]">4</span>
                </div>
                <div>
                  <h3 className="text-lg mb-1">Start Receiving Requests</h3>
                  <p className="text-sm text-[#718096]">
                    Your profile goes live and families can book your services
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-[#E8F4FD]">
            <div className="text-center">
              <p className="text-[#2D3748] mb-2">
                We'll contact you at <strong>{formData.phone}</strong>
              </p>
              <p className="text-sm text-[#718096]">
                Check your email at {formData.email} for verification steps
              </p>
            </div>
          </Card>

          <div className="mt-8 text-center">
            <Button onClick={() => navigate('/')}>Back to Home</Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              step >= 1 ? 'bg-[#4A90E2] text-white' : 'bg-[#E2E8F0] text-[#718096]'
            }`}>
              1
            </div>
            <div className={`w-20 h-1 ${step >= 2 ? 'bg-[#4A90E2]' : 'bg-[#E2E8F0]'}`}></div>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              step >= 2 ? 'bg-[#4A90E2] text-white' : 'bg-[#E2E8F0] text-[#718096]'
            }`}>
              2
            </div>
          </div>
          <p className="text-center text-sm text-[#718096]">
            {step === 1 ? 'Basic Details' : 'Document Upload'}
          </p>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4">Join Our Caregiver Network</h1>
          <p className="text-lg text-[#718096] max-w-2xl mx-auto">
            Help families find trusted care. Join thousands of verified caregivers on CareConnect.
          </p>
        </div>

        {/* Benefits */}
        {step === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="text-center">
              <div className="w-12 h-12 rounded-xl bg-[#E8F4FD] flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-[#4A90E2]" />
              </div>
              <h3 className="text-lg mb-2">Verified Platform</h3>
              <p className="text-sm text-[#718096]">Work with verified families in a safe environment</p>
            </Card>
            <Card className="text-center">
              <div className="w-12 h-12 rounded-xl bg-[#E8F4FD] flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6 text-[#4A90E2]" />
              </div>
              <h3 className="text-lg mb-2">Fair Compensation</h3>
              <p className="text-sm text-[#718096]">Set your own rates and work schedule</p>
            </Card>
            <Card className="text-center">
              <div className="w-12 h-12 rounded-xl bg-[#E8F4FD] flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-[#4A90E2]" />
              </div>
              <h3 className="text-lg mb-2">24/7 Support</h3>
              <p className="text-sm text-[#718096]">Always here to help and support you</p>
            </Card>
          </div>
        )}

        {/* Form */}
        <Card>
          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl mb-6">Basic Information</h2>
                
                <div>
                  <label className="block text-sm font-semibold text-[#2D3748] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A90E2] focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#2D3748] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A90E2] focus:border-transparent"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#2D3748] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A90E2] focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#2D3748] mb-2">
                      Qualification *
                    </label>
                    <select
                      name="qualification"
                      value={formData.qualification}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A90E2] focus:border-transparent appearance-none bg-white"
                    >
                      <option value="">Select qualification</option>
                      <option value="ANM">ANM</option>
                      <option value="GNM">GNM</option>
                      <option value="BSc Nursing">BSc Nursing</option>
                      <option value="MSc Nursing">MSc Nursing</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#2D3748] mb-2">
                      Years of Experience *
                    </label>
                    <input
                      type="number"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      required
                      min="0"
                      className="w-full px-4 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A90E2] focus:border-transparent"
                      placeholder="5"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#2D3748] mb-2">
                    Languages Spoken *
                  </label>
                  <input
                    type="text"
                    name="languages"
                    value={formData.languages}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A90E2] focus:border-transparent"
                    placeholder="Hindi, English, etc."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#2D3748] mb-2">
                    Specialization *
                  </label>
                  <textarea
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="w-full px-4 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A90E2] focus:border-transparent resize-none"
                    placeholder="Elder Care, Post-Surgery Care, etc."
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl mb-6">Document Upload</h2>
                <p className="text-[#718096] mb-6">
                  Please upload clear copies of your documents for verification. All information is kept confidential and secure.
                </p>

                {[
                  { label: 'Nursing Certificate', required: true },
                  { label: 'Government ID (Aadhar/PAN)', required: true },
                  { label: 'Police Verification Certificate', required: false },
                  { label: 'Additional Certifications', required: false },
                ].map((doc, index) => (
                  <div key={index} className="border-2 border-dashed border-[#E2E8F0] rounded-xl p-6 hover:border-[#4A90E2] transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm font-semibold text-[#2D3748]">
                        {doc.label} {doc.required && '*'}
                      </label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Upload className="w-5 h-5 text-[#4A90E2]" />
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="text-sm text-[#718096] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:bg-[#E8F4FD] file:text-[#4A90E2] hover:file:bg-[#4A90E2] hover:file:text-white file:cursor-pointer"
                      />
                    </div>
                    <p className="text-xs text-[#718096] mt-2">PDF, JPG, or PNG (max 5MB)</p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-between items-center mt-8 pt-6 border-t border-[#E2E8F0]">
              {step === 2 && (
                <Button
                  variant="outline"
                  onClick={() => setStep(1)}
                  type="button"
                >
                  Back
                </Button>
              )}
              <div className={step === 1 ? 'ml-auto' : ''}>
                <Button type="submit" size="lg">
                  {step === 1 ? 'Continue to Documents' : 'Submit Application'}
                </Button>
              </div>
            </div>
          </form>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
