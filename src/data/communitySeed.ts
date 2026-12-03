import { CommunityState } from '../types';

export const AVATAR_COLORS = [
  'bg-red-700',
  'bg-amber-600',
  'bg-emerald-700',
  'bg-blue-700',
  'bg-purple-700',
  'bg-rose-700',
];

export const INITIAL_COMMUNITY_STATE: CommunityState = {
  messages: [],
  comments: [],
  reports: [],
  reviews: [],
  helpfulQuestionIds: [],
};
