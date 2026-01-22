import { Heart, Shield, UserCheck, Clock, Star, Users, Stethoscope, Baby, Activity, ArrowRight, CheckCircle2, Quote } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';
import { Header } from './Header';
import { Footer } from './Footer';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomeProps {
  onNavigate: (screen: string, data?: any) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const careCategories = [
    {
      icon: Heart,
      title: 'Elder Care',
      description: 'Compassionate care for elderly loved ones with dignity and respect',
      color: 'var(--color-primary)',
      bgColor: 'var(--color-primary-lighter)',
    },
    {
      icon: Stethoscope,
      title: 'Post-Surgery Care',
      description: 'Professional recovery support and medical monitoring at home',
      color: 'var(--color-secondary)',
      bgColor: 'var(--color-secondary-light)',
    },
    {
      icon: Activity,
      title: 'Injury Care',
      description: 'Specialized attention for injury recovery and rehabilitation',
      color: '#9B8FD9',
      bgColor: '#E8E5F7',
    },
    {
      icon: Baby,
      title: 'Medical Nanny',
      description: 'Trained caregivers for infants and children with medical needs',
      color: 'var(--color-accent)',
      bgColor: 'var(--color-accent-light)',
    },
  ];

  const features = [
    {
      icon: Shield,
      title: 'Verified Professionals',
      description: 'All caregivers undergo thorough background checks and credential verification',
    },
    {
      icon: UserCheck,
      title: 'Qualified & Trained',
      description: 'GNM, BSc Nursing certified professionals with proven experience',
    },
    {
      icon: Clock,
      title: 'Available 24/7',
      description: 'Round-the-clock support and emergency assistance when you need it',
    },
    {
      icon: Heart,
      title: 'Replacement Guarantee',
      description: 'Free caregiver replacement if you\'re not completely satisfied',
    },
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'Mumbai',
      rating: 5,
      text: 'The caregiver we found through CareConnect has been a blessing for our mother. Professional, caring, and always on time. Highly recommended!',
      image: 'https://images.unsplash.com/photo-1560885673-4e2f056f6e2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwY2FyZSUyMG51cnNlJTIwSW5kaWF8ZW58MXx8fHwxNzY3OTQ0MDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: 'Priya Sharma',
      location: 'Delhi',
      rating: 5,
      text: 'After my father\'s surgery, we needed reliable medical care at home. CareConnect made it so easy to find a qualified nurse. Thank you!',
      image: 'https://images.unsplash.com/photo-1638202993928-7267aad84c31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwcHJvZmVzc2lvbmFsJTIwd29tYW58ZW58MXx8fHwxNzY3OTEyOTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: 'Amit Patel',
      location: 'Bangalore',
      rating: 5,
      text: 'Excellent service! The platform is easy to use and the caregivers are genuinely compassionate. Peace of mind for our family.',
      image: 'https://images.unsplash.com/photo-1765896387398-1e1ae8d2eb85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJlZ2l2ZXIlMjBlbGRlcmx5JTIwcGVyc29ufGVufDF8fHx8MTc2Nzk0NDAzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={onNavigate} transparent />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[var(--color-primary-lighter)] via-white to-[var(--color-secondary-light)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 shadow-sm">
                <div className="w-2 h-2 bg-[var(--color-success)] rounded-full animate-pulse"></div>
                <span className="text-sm text-[var(--color-text-secondary)]">Trusted by 10,000+ families across India</span>
              </div>
              <h1 className="mb-6">
                Trusted Medical Care<br />at Home
              </h1>
              <p className="text-xl text-[var(--color-text-secondary)] mb-8 leading-relaxed">
                Connect with verified nurses, medical caregivers, and patient attendants. 
                Professional care with compassion, delivered to your doorstep.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="large" onClick={() => onNavigate('care-selection')}>
                  Find a Caregiver
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="large" onClick={() => onNavigate('caregiver-onboarding')}>
                  Become a Caregiver
                </Button>
              </div>
              <div className="flex items-center gap-8 mt-8">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[var(--color-success)]" />
                  <span className="text-sm text-[var(--color-text-secondary)]">100% Verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-[var(--color-warning)]" fill="var(--color-warning)" />
                  <span className="text-sm text-[var(--color-text-secondary)]">4.8/5 Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-[var(--color-primary)]" />
                  <span className="text-sm text-[var(--color-text-secondary)]">500+ Caregivers</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1765896387398-1e1ae8d2eb85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJlZ2l2ZXIlMjBlbGRlcmx5JTIwcGVyc29ufGVufDF8fHx8MTc2Nzk0NDAzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Caregiver with elderly person"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[var(--color-success)] rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold">24/7 Support</p>
                    <p className="text-sm text-[var(--color-text-secondary)]">Always here for you</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Care Categories */}
      <section className="py-20 bg-[var(--color-neutral-50)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Care Services We Provide</h2>
            <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
              Specialized care tailored to your loved one's unique needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careCategories.map((category, index) => (
              <Card key={index} hover onClick={() => onNavigate('care-selection')}>
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: category.bgColor }}
                >
                  <category.icon className="w-7 h-7" style={{ color: category.color }} />
                </div>
                <h3 className="text-xl mb-2">{category.title}</h3>
                <p className="text-[var(--color-text-secondary)]">{category.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Why Families Trust Us</h2>
            <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
              Your loved ones deserve the best care. Here's what makes us different.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[var(--color-primary-lighter)] to-[var(--color-secondary-light)] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-[var(--color-primary)]" />
                </div>
                <h3 className="text-lg mb-2">{feature.title}</h3>
                <p className="text-[var(--color-text-secondary)]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-[var(--color-primary-lighter)] to-[var(--color-secondary-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">What Families Are Saying</h2>
            <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
              Real stories from real families who found peace of mind
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <Quote className="w-8 h-8 text-[var(--color-primary)] mb-4 opacity-30" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[var(--color-warning)]" fill="var(--color-warning)" />
                  ))}
                </div>
                <p className="text-[var(--color-text-secondary)] mb-6 leading-relaxed">{testimonial.text}</p>
                <div className="flex items-center gap-3">
                  <ImageWithFallback 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-[var(--color-text-light)]">{testimonial.location}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] rounded-3xl p-12 text-white">
            <h2 className="text-white mb-4">Ready to Find the Perfect Caregiver?</h2>
            <p className="text-lg mb-8 opacity-95">
              Join thousands of families who trust us with their loved ones' care
            </p>
            <Button 
              size="large" 
              onClick={() => onNavigate('care-selection')}
              className="!bg-white !text-[var(--color-primary)] hover:!bg-[var(--color-neutral-50)]"
            >
              Get Started Now
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
