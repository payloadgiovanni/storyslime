
import React from 'react';
import { Page, BadgeId } from '../types.ts';
import { useGamification } from '../hooks/useGamification.ts';
import { BADGES } from '../constants.ts';

interface GooMeterPageProps {
  navigateTo: (page: Page) => void;
}

const GooMeterPage: React.FC<GooMeterPageProps> = ({ navigateTo }) => {
  const { earnedBadges } = useGamification();

  const allBadgeIds = Object.keys(BADGES) as BadgeId[];

  return (
    <div className="text-center w-full max-w-lg mx-auto">
      <h2 className="font-bungee-shade text-5xl md:text-7xl text-white mb-8">
        Brain Goo Meter
      </h2>
      <div className="bg-white/80 p-6 md:p-8 rounded-2xl border-4 border-deep-purple text-deep-purple">
        <p className="text-xl mb-6">You've collected some super slimy badges! Keep chatting to earn more!</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {allBadgeIds.map((badgeId) => {
            const badge = BADGES[badgeId];
            const hasEarned = earnedBadges.includes(badgeId);
            const Icon = badge.icon;

            return (
              <div
                key={badge.id}
                className={`p-4 rounded-xl text-center transition-all duration-300 ${hasEarned ? 'bg-neon-lime' : 'bg-gray-300'}`}
              >
                <div className={`mx-auto w-24 h-24 mb-2 transition-all duration-300 ${hasEarned ? 'grayscale-0' : 'grayscale'}`}>
                  <Icon className="w-full h-full" />
                </div>
                <h3 className="font-bold text-lg text-deep-purple">{badge.name}</h3>
                <p className={`text-sm ${hasEarned ? 'text-deep-purple' : 'text-gray-600'}`}>{badge.description}</p>
              </div>
            );
          })}
        </div>
      </div>
      <button onClick={() => navigateTo('landing')} className="mt-8 bg-white text-bubble-gum-pink font-bold text-xl py-3 px-8 rounded-full border-4 border-deep-purple transition-colors duration-200 hover:bg-gray-200">
        &larr; Back to Home
      </button>
    </div>
  );
};

export default GooMeterPage;
