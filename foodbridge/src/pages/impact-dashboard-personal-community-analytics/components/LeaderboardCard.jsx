import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const LeaderboardCard = ({ rank, name, avatar, impact, category = "meals", isCurrentUser = false }) => {
  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return { icon: 'Crown', color: 'text-warning' };
      case 2: return { icon: 'Medal', color: 'text-muted-foreground' };
      case 3: return { icon: 'Award', color: 'text-accent' };
      default: return null;
    }
  };

  const rankIcon = getRankIcon(rank);

  return (
    <div className={`flex items-center space-x-4 p-4 rounded-lg transition-smooth ${
      isCurrentUser 
        ? 'bg-primary/5 border border-primary/20' :'bg-card hover:bg-surface'
    }`}>
      {/* Rank */}
      <div className="flex items-center justify-center w-8 h-8">
        {rankIcon ? (
          <Icon name={rankIcon?.icon} size={20} className={rankIcon?.color} strokeWidth={2} />
        ) : (
          <span className="font-headline text-lg font-bold text-muted-foreground">
            {rank}
          </span>
        )}
      </div>
      {/* Avatar */}
      <div className="relative">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-border">
          <Image 
            src={avatar} 
            alt={`${name}'s avatar`}
            className="w-full h-full object-cover"
          />
        </div>
        {isCurrentUser && (
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
            <Icon name="User" size={12} className="text-white" strokeWidth={2} />
          </div>
        )}
      </div>
      {/* User Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2">
          <h4 className={`font-body-semibold text-sm truncate ${
            isCurrentUser ? 'text-primary' : 'text-foreground'
          }`}>
            {name}
            {isCurrentUser && (
              <span className="ml-2 text-xs font-body text-primary">(You)</span>
            )}
          </h4>
        </div>
        <p className="font-body text-xs text-muted-foreground">
          {impact?.toLocaleString()} {category} donated
        </p>
      </div>
      {/* Impact Badge */}
      <div className="flex items-center space-x-1 px-3 py-1 bg-success/10 rounded-full">
        <Icon name="TrendingUp" size={14} className="text-success" strokeWidth={2} />
        <span className="font-body-medium text-xs text-success">
          +{Math.floor(Math.random() * 20 + 5)}%
        </span>
      </div>
    </div>
  );
};

export default LeaderboardCard;