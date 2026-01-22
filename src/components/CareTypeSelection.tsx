import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { Button } from './Button';
import { Card } from './Card';
import { Heart, Activity, Shield, Baby, HeartPulse, Dumbbell, ChevronRight } from 'lucide-react';
import { careCategories } from '../data/mockData';

export function CareTypeSelection() {
  const navigate = useNavigate();
  const [selectedCare, setSelectedCare] = useState<string | null>(null);

  const iconMap: { [key: string]: any } = {
    heart: Heart,
    activity: Activity,
    shield: Shield,
    baby: Baby,
    'heart-pulse': HeartPulse,
    dumbbell: Dumbbell,
  };

  const handleNext = () => {
    if (selectedCare) {
      navigate('/caregivers', { state: { careType: selectedCare } });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      <Header />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-[#4A90E2] text-white flex items-center justify-center text-sm font-semibold">
              1
            </div>
            <div className="w-12 h-1 bg-[#E2E8F0]"></div>
            <div className="w-8 h-8 rounded-full bg-[#E2E8F0] text-[#718096] flex items-center justify-center text-sm">
              2
            </div>
            <div className="w-12 h-1 bg-[#E2E8F0]"></div>
            <div className="w-8 h-8 rounded-full bg-[#E2E8F0] text-[#718096] flex items-center justify-center text-sm">
              3
            </div>
            <div className="w-12 h-1 bg-[#E2E8F0]"></div>
            <div className="w-8 h-8 rounded-full bg-[#E2E8F0] text-[#718096] flex items-center justify-center text-sm">
              4
            </div>
          </div>
          <p className="text-center text-sm text-[#718096]">Step 1 of 4: Select Care Type</p>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4">What Type of Care Do You Need?</h1>
          <p className="text-lg text-[#718096] max-w-2xl mx-auto">
            Select the care type that best matches your needs. We'll connect you with specialized caregivers.
          </p>
        </div>

        {/* Care Type Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {careCategories.map((category) => {
            const IconComponent = iconMap[category.icon];
            const isSelected = selectedCare === category.id;
            
            return (
              <Card
                key={category.id}
                onClick={() => setSelectedCare(category.id)}
                className={`cursor-pointer transition-all duration-200 relative ${
                  isSelected
                    ? 'ring-2 ring-[#4A90E2] bg-[#E8F4FD]'
                    : 'hover:shadow-lg'
                }`}
              >
                {category.popular && (
                  <div className="absolute top-4 right-4 bg-[#7ED8C9] text-white text-xs px-3 py-1 rounded-full">
                    Popular
                  </div>
                )}
                
                <div className="flex items-start space-x-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    isSelected
                      ? 'bg-[#4A90E2] shadow-md'
                      : 'bg-gradient-to-br from-[#E8F4FD] to-[#E6F7F4]'
                  }`}>
                    <IconComponent className={`w-7 h-7 ${isSelected ? 'text-white' : 'text-[#4A90E2]'}`} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="mb-2">{category.title}</h3>
                    <p className="text-sm text-[#718096]">{category.description}</p>
                  </div>

                  {isSelected && (
                    <div className="w-6 h-6 rounded-full bg-[#4A90E2] flex items-center justify-center flex-shrink-0">
                      <ChevronRight className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={() => navigate('/')}
          >
            Back to Home
          </Button>
          
          <Button
            onClick={handleNext}
            disabled={!selectedCare}
            size="lg"
          >
            Continue to Browse Caregivers
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
