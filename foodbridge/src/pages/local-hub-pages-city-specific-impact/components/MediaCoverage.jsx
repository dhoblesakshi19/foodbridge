import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MediaCoverage = ({ cityData }) => {
  return (
    <div className="bg-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold text-foreground mb-4">
            Media Coverage & Recognition
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
            Local media coverage, government endorsements, and community leader testimonials from {cityData?.name}
          </p>
        </div>

        {/* Featured Media Story */}
        <div className="bg-card rounded-2xl overflow-hidden shadow-warm-lg mb-12">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="relative h-80 lg:h-auto">
              <Image
                src={cityData?.featuredMedia?.image}
                alt={cityData?.featuredMedia?.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-body-medium">
                Featured Story
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <Image
                      src={cityData?.featuredMedia?.outlet?.logo}
                      alt={cityData?.featuredMedia?.outlet?.name}
                      className="w-8 h-8 object-contain"
                    />
                    <span className="font-body-medium text-sm text-foreground">
                      {cityData?.featuredMedia?.outlet?.name}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center space-x-2 mb-4">
                <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
                <span className="text-muted-foreground font-body text-sm">
                  {cityData?.featuredMedia?.date}
                </span>
              </div>
              
              <h3 className="font-headline text-2xl font-bold text-foreground mb-4">
                {cityData?.featuredMedia?.title}
              </h3>
              
              <p className="text-muted-foreground font-body mb-6 leading-relaxed">
                {cityData?.featuredMedia?.excerpt}
              </p>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-2">
                  <Icon name="Eye" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
                  <span className="text-muted-foreground font-body text-sm">
                    {cityData?.featuredMedia?.views} views
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Share" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
                  <span className="text-muted-foreground font-body text-sm">
                    {cityData?.featuredMedia?.shares} shares
                  </span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="default"
                  iconName="ExternalLink"
                  iconPosition="right"
                  className="flex-1"
                >
                  Read Full Story
                </Button>
                <Button
                  variant="outline"
                  iconName="Share"
                  iconPosition="left"
                  className="flex-1"
                >
                  Share Story
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Media Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {cityData?.mediaStories?.map((story, index) => (
            <div key={index} className="bg-card rounded-xl overflow-hidden shadow-warm hover:shadow-warm-lg transition-smooth group">
              <div className="relative h-48">
                <Image
                  src={story?.image}
                  alt={story?.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-2">
                  <Image
                    src={story?.outlet?.logo}
                    alt={story?.outlet?.name}
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <div className="absolute top-4 right-4">
                  <div className={`px-2 py-1 rounded-full text-xs font-body-medium ${
                    story?.type === 'news' ? 'bg-primary text-white' :
                    story?.type === 'interview'? 'bg-secondary text-white' : 'bg-accent text-white'
                  }`}>
                    {story?.type}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-muted-foreground font-body text-sm">
                    {story?.outlet?.name}
                  </span>
                  <span className="text-muted-foreground font-body text-sm">
                    {story?.date}
                  </span>
                </div>
                
                <h4 className="font-headline text-lg font-bold text-foreground mb-3 line-clamp-2">
                  {story?.title}
                </h4>
                
                <p className="text-muted-foreground font-body text-sm mb-4 line-clamp-3">
                  {story?.excerpt}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Icon name="Eye" size={14} color="var(--color-muted-foreground)" strokeWidth={2} />
                      <span className="text-muted-foreground font-body text-xs">
                        {story?.views}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Share" size={14} color="var(--color-muted-foreground)" strokeWidth={2} />
                      <span className="text-muted-foreground font-body text-xs">
                        {story?.shares}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)]?.map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={12}
                        color={i < story?.rating ? "var(--color-warning)" : "var(--color-muted)"}
                        strokeWidth={2}
                        className={i < story?.rating ? "fill-current" : ""}
                      />
                    ))}
                  </div>
                </div>
                
                <Button
                  variant="outline"
                  size="sm"
                  iconName="ExternalLink"
                  iconPosition="right"
                  fullWidth
                >
                  Read More
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Awards & Recognition */}
        <div className="bg-card rounded-xl p-8 shadow-warm mb-16">
          <div className="text-center mb-8">
            <h3 className="font-headline text-2xl font-bold text-foreground mb-4">
              Awards & Recognition
            </h3>
            <p className="text-muted-foreground font-body">
              Honors received for community impact and food redistribution efforts
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {cityData?.awards?.map((award, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-gradient-mesh rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-smooth">
                  <Icon name={award?.icon} size={32} color="white" strokeWidth={2.5} />
                </div>
                <h4 className="font-headline text-lg font-bold text-foreground mb-2">
                  {award?.title}
                </h4>
                <p className="text-primary font-body-medium text-sm mb-2">
                  {award?.organization}
                </p>
                <p className="text-muted-foreground font-body text-sm mb-3">
                  {award?.description}
                </p>
                <div className="text-muted-foreground font-body text-xs">
                  {award?.year}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <div className="text-center mb-12">
            <h3 className="font-headline text-2xl font-bold text-foreground mb-4">
              Community Leader Testimonials
            </h3>
            <p className="text-muted-foreground font-body">
              What local leaders are saying about our impact in {cityData?.name}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {cityData?.testimonials?.map((testimonial, index) => (
              <div key={index} className="bg-card rounded-xl p-8 shadow-warm hover:shadow-warm-lg transition-smooth">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="relative w-16 h-16 flex-shrink-0">
                    <Image
                      src={testimonial?.avatar}
                      alt={testimonial?.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="CheckCircle" size={14} color="white" strokeWidth={2.5} />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-headline text-lg font-bold text-foreground">
                      {testimonial?.name}
                    </h4>
                    <p className="text-primary font-body-medium text-sm">
                      {testimonial?.title}
                    </p>
                    <p className="text-muted-foreground font-body text-sm">
                      {testimonial?.organization}
                    </p>
                  </div>
                </div>
                
                <blockquote className="text-muted-foreground font-body italic mb-4 leading-relaxed">
                  "{testimonial?.quote}"
                </blockquote>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)]?.map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={16}
                        color="var(--color-warning)"
                        strokeWidth={2}
                        className="fill-current"
                      />
                    ))}
                  </div>
                  <span className="text-muted-foreground font-body text-sm">
                    {testimonial?.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaCoverage;