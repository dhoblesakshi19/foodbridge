import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SchedulingCalendar = ({ selectedDate, selectedTime, onDateSelect, onTimeSelect, selectedNGO }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Mock NGO data for the selected NGO
  const ngoData = {
    'ngo-1': {
      name: 'City Harvest Food Bank',
      availableTimes: {
        'morning': ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'],
        'afternoon': ['2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM']
      },
      unavailableDates: ['2025-08-18', '2025-08-25'], // Sundays
      preferredTimes: ['10:00 AM', '3:00 PM'],
      pickupNotes: 'Please use the loading dock entrance on the west side of the building.'
    },
    'ngo-2': {
      name: 'Community Kitchen Network',
      availableTimes: {
        'morning': ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'],
        'afternoon': ['4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM']
      },
      unavailableDates: ['2025-08-19'], // Mondays
      preferredTimes: ['11:00 AM', '5:00 PM'],
      pickupNotes: 'Mobile pickup available. Please call 30 minutes before scheduled time.'
    },
    'ngo-3': {
      name: 'Fresh Start Family Center',
      availableTimes: {
        'morning': ['8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM'],
        'afternoon': ['1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM']
      },
      unavailableDates: ['2025-08-17', '2025-08-24'], // Saturdays
      preferredTimes: ['9:00 AM', '2:00 PM'],
      pickupNotes: 'Family-friendly environment. Children welcome during pickup.'
    }
  };

  const currentNGO = ngoData?.[selectedNGO] || ngoData?.['ngo-1'];

  // Generate calendar days
  const generateCalendarDays = () => {
    const year = currentMonth?.getFullYear();
    const month = currentMonth?.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate?.setDate(startDate?.getDate() - firstDay?.getDay());

    const days = [];
    const today = new Date();
    today?.setHours(0, 0, 0, 0);

    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date?.setDate(startDate?.getDate() + i);
      
      const dateString = date?.toISOString()?.split('T')?.[0];
      const isCurrentMonth = date?.getMonth() === month;
      const isPast = date < today;
      const isUnavailable = currentNGO?.unavailableDates?.includes(dateString);
      const isSelected = selectedDate === dateString;
      const isToday = date?.toDateString() === today?.toDateString();

      days?.push({
        date,
        dateString,
        day: date?.getDate(),
        isCurrentMonth,
        isPast,
        isUnavailable,
        isSelected,
        isToday,
        isAvailable: isCurrentMonth && !isPast && !isUnavailable
      });
    }

    return days;
  };

  const calendarDays = generateCalendarDays();
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    newMonth?.setMonth(currentMonth?.getMonth() + direction);
    setCurrentMonth(newMonth);
  };

  const getTimeSlots = () => {
    if (!selectedDate) return [];
    
    const allTimes = [
      ...currentNGO?.availableTimes?.morning?.map(time => ({ time, period: 'morning', label: 'Morning' })),
      ...currentNGO?.availableTimes?.afternoon?.map(time => ({ time, period: 'afternoon', label: 'Afternoon' }))
    ];

    return allTimes;
  };

  const timeSlots = getTimeSlots();

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-headline text-foreground mb-2">
          Schedule your pickup
        </h2>
        <p className="text-muted-foreground font-body">
          Choose a convenient date and time for {currentNGO?.name}
        </p>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Calendar */}
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-surface rounded-lg border border-border">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateMonth(-1)}
              iconName="ChevronLeft"
              iconSize={16}
            />
            <h3 className="font-headline text-lg text-foreground">
              {monthNames?.[currentMonth?.getMonth()]} {currentMonth?.getFullYear()}
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateMonth(1)}
              iconName="ChevronRight"
              iconSize={16}
            />
          </div>

          <div className="bg-card rounded-lg border border-border p-4">
            {/* Day headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']?.map((day) => (
                <div key={day} className="p-2 text-center text-sm font-body-medium text-muted-foreground">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar days */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays?.map((day, index) => (
                <button
                  key={index}
                  onClick={() => day?.isAvailable && onDateSelect(day?.dateString)}
                  disabled={!day?.isAvailable}
                  className={`
                    p-2 text-sm font-body rounded-lg transition-all duration-200 relative
                    ${!day?.isCurrentMonth ? 'text-muted-foreground/50' : ''}
                    ${day?.isPast || day?.isUnavailable ? 'text-muted-foreground/50 cursor-not-allowed' : ''}
                    ${day?.isAvailable ? 'hover:bg-primary/10 hover:text-primary cursor-pointer' : ''}
                    ${day?.isSelected ? 'bg-primary text-primary-foreground shadow-warm' : ''}
                    ${day?.isToday && !day?.isSelected ? 'bg-accent/20 text-accent font-body-medium' : ''}
                  `}
                >
                  {day?.day}
                  {day?.isToday && (
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-accent rounded-full"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 text-xs font-body">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded"></div>
              <span className="text-muted-foreground">Selected</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent/20 rounded"></div>
              <span className="text-muted-foreground">Today</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-muted-foreground/20 rounded"></div>
              <span className="text-muted-foreground">Unavailable</span>
            </div>
          </div>
        </div>

        {/* Time Slots */}
        <div className="space-y-4">
          <div className="p-4 bg-surface rounded-lg border border-border">
            <div className="flex items-center space-x-3 mb-4">
              <Icon name="Clock" size={20} className="text-primary" />
              <h3 className="font-headline text-lg text-foreground">
                Available Times
              </h3>
            </div>
            
            {selectedDate ? (
              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-body">
                  {new Date(selectedDate + 'T00:00:00')?.toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>

                {/* Morning slots */}
                {currentNGO?.availableTimes?.morning?.length > 0 && (
                  <div>
                    <h4 className="text-sm font-body-medium text-foreground mb-2 flex items-center space-x-2">
                      <Icon name="Sunrise" size={16} className="text-golden-yellow" />
                      <span>Morning</span>
                    </h4>
                    <div className="grid grid-cols-3 gap-2">
                      {currentNGO?.availableTimes?.morning?.map((time) => (
                        <Button
                          key={time}
                          variant={selectedTime === time ? "default" : "outline"}
                          size="sm"
                          onClick={() => onTimeSelect(time)}
                          className={`text-xs ${
                            currentNGO?.preferredTimes?.includes(time) ? 'ring-2 ring-success/30' : ''
                          }`}
                        >
                          {time}
                          {currentNGO?.preferredTimes?.includes(time) && (
                            <Icon name="Star" size={12} className="ml-1 text-golden-yellow" />
                          )}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Afternoon slots */}
                {currentNGO?.availableTimes?.afternoon?.length > 0 && (
                  <div>
                    <h4 className="text-sm font-body-medium text-foreground mb-2 flex items-center space-x-2">
                      <Icon name="Sun" size={16} className="text-energetic-orange" />
                      <span>Afternoon</span>
                    </h4>
                    <div className="grid grid-cols-3 gap-2">
                      {currentNGO?.availableTimes?.afternoon?.map((time) => (
                        <Button
                          key={time}
                          variant={selectedTime === time ? "default" : "outline"}
                          size="sm"
                          onClick={() => onTimeSelect(time)}
                          className={`text-xs ${
                            currentNGO?.preferredTimes?.includes(time) ? 'ring-2 ring-success/30' : ''
                          }`}
                        >
                          {time}
                          {currentNGO?.preferredTimes?.includes(time) && (
                            <Icon name="Star" size={12} className="ml-1 text-golden-yellow" />
                          )}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Preferred times note */}
                <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <Icon name="Star" size={16} className="text-success mt-0.5" />
                    <div>
                      <p className="text-sm font-body-medium text-success">Preferred Times</p>
                      <p className="text-xs text-success/80 font-body">
                        Times marked with a star are preferred by the organization for optimal coordination.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground font-body">
                  Please select a date to view available time slots
                </p>
              </div>
            )}
          </div>

          {/* Pickup Information */}
          {selectedDate && selectedTime && (
            <div className="p-4 bg-card rounded-lg border border-border">
              <div className="flex items-center space-x-3 mb-4">
                <Icon name="MapPin" size={20} className="text-primary" />
                <h3 className="font-headline text-lg text-foreground">
                  Pickup Information
                </h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground font-body">Organization:</span>
                  <span className="font-body-medium text-foreground">{currentNGO?.name}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground font-body">Date & Time:</span>
                  <span className="font-body-medium text-foreground">
                    {new Date(selectedDate + 'T00:00:00')?.toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })} at {selectedTime}
                  </span>
                </div>
                
                <div className="pt-3 border-t border-border">
                  <p className="text-sm font-body-medium text-foreground mb-2">Special Instructions:</p>
                  <p className="text-sm text-muted-foreground font-body">
                    {currentNGO?.pickupNotes}
                  </p>
                </div>

                <div className="flex items-center space-x-2 p-3 bg-accent/10 border border-accent/20 rounded-lg">
                  <Icon name="Phone" size={16} className="text-accent" />
                  <span className="text-sm font-body text-accent">
                    We'll send pickup reminders 24 hours and 1 hour before your scheduled time.
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SchedulingCalendar;