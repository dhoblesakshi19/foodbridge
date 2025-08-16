import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const DonationModal = ({ organization, onClose, onDonate }) => {
  const [donationType, setDonationType] = useState('food');
  const [foodType, setFoodType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [message, setMessage] = useState('');

  if (!organization) return null;

  const foodTypeOptions = [
    { value: 'prepared-meals', label: 'Prepared Meals' },
    { value: 'fresh-produce', label: 'Fresh Produce' },
    { value: 'packaged-foods', label: 'Packaged Foods' },
    { value: 'dairy-products', label: 'Dairy Products' },
    { value: 'meat-protein', label: 'Meat & Protein' },
    { value: 'baked-goods', label: 'Baked Goods' },
    { value: 'beverages', label: 'Beverages' }
  ];

  const quantityOptions = [
    { value: '1-10', label: '1-10 servings' },
    { value: '11-25', label: '11-25 servings' },
    { value: '26-50', label: '26-50 servings' },
    { value: '51-100', label: '51-100 servings' },
    { value: '100+', label: '100+ servings' }
  ];

  const timeOptions = [
    { value: 'asap', label: 'As soon as possible' },
    { value: 'today', label: 'Today (within 4 hours)' },
    { value: 'tomorrow', label: 'Tomorrow' },
    { value: 'this-week', label: 'This week' },
    { value: 'flexible', label: 'Flexible timing' }
  ];

  const handleSubmit = (e) => {
    e?.preventDefault();
    const donationData = {
      organizationId: organization?.id,
      type: donationType,
      foodType,
      quantity,
      pickupTime,
      message
    };
    onDonate(donationData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-xl shadow-warm-lg max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-border">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface flex-shrink-0">
              <Image 
                src={organization?.image} 
                alt={`${organization?.name} logo`}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-headline text-xl text-foreground font-semibold">
                Donate to {organization?.name}
              </h2>
              <p className="text-muted-foreground mt-1">{organization?.location}</p>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center space-x-1">
                  <Icon name="Shield" size={14} color="var(--color-golden-yellow)" strokeWidth={2} />
                  <span className="text-sm text-golden-yellow font-body-medium">Gold Verified</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={14} color="var(--color-success)" strokeWidth={2} />
                  <span className="text-sm text-success font-body-medium">{organization?.responseTime}</span>
                </div>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <Icon name="X" size={24} strokeWidth={2} />
          </Button>
        </div>

        {/* Current Urgent Need */}
        {organization?.urgentNeed && (
          <div className="p-6 bg-error/5 border-b border-border">
            <div className="flex items-start space-x-3">
              <Icon name="AlertCircle" size={20} color="var(--color-error)" strokeWidth={2} />
              <div className="flex-1">
                <h3 className="font-body-semibold text-error mb-1">Urgent Need</h3>
                <p className="text-sm text-foreground leading-relaxed mb-2">
                  {organization?.urgentNeed?.description}
                </p>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={14} color="var(--color-error)" strokeWidth={2} />
                    <span className="text-sm text-error font-body-medium">
                      {organization?.urgentNeed?.timeLeft}
                    </span>
                  </div>
                  <div className="flex-1 bg-white rounded-full h-2">
                    <div 
                      className="h-full bg-error rounded-full"
                      style={{ width: `${organization?.urgentNeed?.fulfillment}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-error font-body-medium">
                    {organization?.urgentNeed?.fulfillment}% fulfilled
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Donation Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto max-h-96">
          {/* Donation Type */}
          <div>
            <label className="block text-sm font-body-medium text-foreground mb-3">
              What would you like to donate?
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDonationType('food')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  donationType === 'food' ?'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50 text-foreground'
                }`}
              >
                <Icon name="Utensils" size={24} className="mx-auto mb-2" strokeWidth={2} />
                <div className="font-body-medium">Food Donation</div>
                <div className="text-xs text-muted-foreground mt-1">Meals, produce, packaged foods</div>
              </button>
              <button
                type="button"
                onClick={() => setDonationType('monetary')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  donationType === 'monetary' ?'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50 text-foreground'
                }`}
              >
                <Icon name="DollarSign" size={24} className="mx-auto mb-2" strokeWidth={2} />
                <div className="font-body-medium">Monetary</div>
                <div className="text-xs text-muted-foreground mt-1">Financial contribution</div>
              </button>
            </div>
          </div>

          {/* Food Donation Details */}
          {donationType === 'food' && (
            <>
              <Select
                label="Food Type"
                description="What type of food are you donating?"
                options={foodTypeOptions}
                value={foodType}
                onChange={setFoodType}
                required
              />

              <Select
                label="Estimated Quantity"
                description="Approximate number of servings"
                options={quantityOptions}
                value={quantity}
                onChange={setQuantity}
                required
              />

              <Select
                label="Pickup Timing"
                description="When would you like this picked up?"
                options={timeOptions}
                value={pickupTime}
                onChange={setPickupTime}
                required
              />
            </>
          )}

          {/* Monetary Donation Details */}
          {donationType === 'monetary' && (
            <div className="space-y-4">
              <Input
                label="Donation Amount"
                type="number"
                placeholder="Enter amount in USD"
                min="5"
                step="5"
                required
                description="Minimum donation is $5"
              />
              <div className="grid grid-cols-4 gap-2">
                {[25, 50, 100, 250]?.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    className="p-3 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all text-center"
                  >
                    <div className="font-body-semibold text-primary">${amount}</div>
                    <div className="text-xs text-muted-foreground">~{amount * 3} meals</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Additional Message */}
          <div>
            <label className="block text-sm font-body-medium text-foreground mb-2">
              Additional Message (Optional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e?.target?.value)}
              placeholder="Any special instructions or notes for the organization..."
              rows={3}
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            />
          </div>

          {/* Organization Contact Info */}
          <div className="bg-surface rounded-lg p-4">
            <h4 className="font-body-semibold text-foreground mb-3">Contact Information</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Phone" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
                <span className="text-muted-foreground">(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Mail" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
                <span className="text-muted-foreground">donations@{organization?.name?.toLowerCase()?.replace(/\s+/g, '')}.org</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
                <span className="text-muted-foreground">{organization?.location}</span>
              </div>
            </div>
          </div>
        </form>

        {/* Footer Actions */}
        <div className="p-6 border-t border-border bg-surface/30">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              {donationType === 'food' ?'Your donation will be picked up within the specified timeframe' :'Your contribution will directly support their mission'
              }
            </div>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={onClose}
                className="border-border text-foreground hover:bg-surface"
              >
                Cancel
              </Button>
              <Link to="/donation-portal-multi-step-flow">
                <Button
                  variant="default"
                  iconName="Heart"
                  iconPosition="left"
                  iconSize={16}
                  className="bg-primary hover:bg-primary/90 text-white shadow-warm"
                >
                  Continue Donation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationModal;