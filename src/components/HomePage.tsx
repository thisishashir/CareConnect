import { useNavigate } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { Button } from './Button';
import { Card } from './Card';
import { Heart, Shield, Clock, CheckCircle, Star, ArrowRight, Users, Award, HeartPulse, Activity, Baby, Dumbbell } from 'lucide-react';
import { careCategories, testimonials } from '../data/mockData';
import { ImageWithFallback } from './ui/ImageWithFallback';

export function HomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Shield,
      title: 'Verified Caregivers',
      description: 'All caregivers undergo rigorous background checks and credential verification',
    },
    {
      icon: Award,
      title: 'Qualified Professionals',
      description: 'GNM and BSc Nursing certified professionals with years of experience',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock assistance and caregiver replacement guarantee',
    },
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'Caregivers trained in respectful, dignified patient care',
    },
  ];

  const iconMap: { [key: string]: any } = {
    heart: Heart,
    activity: Activity,
    shield: Shield,
    baby: Baby,
    'heart-pulse': HeartPulse,
    dumbbell: Dumbbell,
  };

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#E8F4FD] via-white to-[#E6F7F4] pt-12 pb-20 md:pt-20 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <CheckCircle className="w-4 h-4 text-[#68D391]" />
                <span className="text-sm text-[#718096]">Trusted by 10,000+ families</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl">
                Trusted Medical Care <span className="text-[#4A90E2]">at Home</span>
              </h1>
              
              <p className="text-xl text-[#718096] max-w-lg">
                Connect with verified, professional nurses and caregivers. Compassionate care for your loved ones, when they need it most.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={() => navigate('/select-care')}
                >
                  Find a Caregiver
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/caregiver-onboarding')}
                >
                  Become a Caregiver
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div>
                  <div className="flex items-center space-x-1 mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-[#F6AD55] fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-[#718096]">4.9/5 from 2,000+ reviews</p>
                </div>
                <div className="border-l border-[#E2E8F0] pl-8">
                  <p className="text-2xl font-semibold text-[#2D3748]">500+</p>
                  <p className="text-sm text-[#718096]">Verified Caregivers</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#4A90E2]/20 to-[#7ED8C9]/20 rounded-3xl blur-3xl"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1765896387387-0538bc9f997e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                alt="Compassionate caregiver with elderly patient"
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Care Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Care Services We Provide</h2>
            <p className="text-lg text-[#718096] max-w-2xl mx-auto">
              Professional medical care tailored to your family's needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {careCategories.map((category) => {
              const IconComponent = iconMap[category.icon];
              return (
                <Card
                  key={category.id}
                  hover
                  onClick={() => navigate('/select-care')}
                  className="relative"
                >
                  {category.popular && (
                    <div className="absolute top-4 right-4 bg-[#7ED8C9] text-white text-xs px-3 py-1 rounded-full">
                      Popular
                    </div>
                  )}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E8F4FD] to-[#E6F7F4] flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6 text-[#4A90E2]" />
                  </div>
                  <h3 className="mb-2">{category.title}</h3>
                  <p className="text-sm text-[#718096]">{category.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="how-it-works" className="py-20 bg-[#FAFBFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Why Families Trust CareConnect</h2>
            <p className="text-lg text-[#718096] max-w-2xl mx-auto">
              We're committed to safety, quality, and peace of mind
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-[#4A90E2]" />
                </div>
                <h3 className="mb-2 text-lg">{feature.title}</h3>
                <p className="text-sm text-[#718096]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Stories from Families Like Yours</h2>
            <p className="text-lg text-[#718096] max-w-2xl mx-auto">
              Real experiences from families who found care through CareConnect
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="space-y-4">
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#F6AD55] fill-current" />
                  ))}
                </div>
                <p className="text-[#2D3748] leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center space-x-3 pt-4 border-t border-[#E2E8F0]">
                  <ImageWithFallback
                    src={testimonial.photo}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-[#2D3748]">{testimonial.name}</p>
                    <p className="text-sm text-[#718096]">{testimonial.location}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#4A90E2] to-[#7ED8C9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="mb-6 text-white">Ready to Find Care for Your Loved Ones?</h2>
          <p className="text-xl mb-8 text-white/90">
            Join thousands of families who trust CareConnect for their home healthcare needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/select-care')}
              className="bg-white text-[#4A90E2] border-white hover:bg-white/90"
            >
              Get Started Now
            </Button>
            <button
              onClick={() => navigate('/caregiver-onboarding')}
              className="inline-flex items-center justify-center px-8 py-4 text-lg rounded-xl bg-transparent text-white border-2 border-white hover:bg-white/10 transition-all duration-200"
            >
              Join as a Caregiver
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
