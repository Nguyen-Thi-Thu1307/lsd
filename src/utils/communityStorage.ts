import { AVATAR_COLORS, INITIAL_COMMUNITY_STATE } from '../data/communitySeed';
import { CommunityState, StudentProfile } from '../types';

const COMMUNITY_KEY = 'neu_lsd_community_state_v1';
const PROFILE_KEY = 'neu_lsd_student_profile_v1';
export const COMMUNITY_CHANNEL_NAME = 'neu_lsd_community_sync_v1';

export function loadStudentProfile(): StudentProfile {
  const raw = localStorage.getItem(PROFILE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Partial<StudentProfile>;
      if (parsed.id && parsed.name) {
        return {
          id: parsed.id,
          name: parsed.name,
          cohort: parsed.cohort || 'Sinh viên NEU',
          avatarColor: parsed.avatarColor || AVATAR_COLORS[0],
        };
      }
    } catch {
      // fall through
    }
  }
  const randomSuffix = Math.floor(100 + Math.random() * 900);
  const created: StudentProfile = {
    id: `user-${Date.now()}-${randomSuffix}`,
    name: `NEUer #${randomSuffix}`,
    cohort: 'K65 • Kinh tế Quốc dân',
    avatarColor: AVATAR_COLORS[randomSuffix % AVATAR_COLORS.length],
  };
  localStorage.setItem(PROFILE_KEY, JSON.stringify(created));
  return created;
}

export function saveStudentProfile(profile: StudentProfile): void {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function loadCommunityState(): CommunityState {
  const raw = localStorage.getItem(COMMUNITY_KEY);
  if (!raw) return INITIAL_COMMUNITY_STATE;
  try {
    const parsed = JSON.parse(raw) as Partial<CommunityState>;
    return {
      messages: Array.isArray(parsed.messages)
        ? parsed.messages.filter((m) => !m.id.startsWith('msg-seed-'))
        : INITIAL_COMMUNITY_STATE.messages,
      reports: Array.isArray(parsed.reports)
        ? parsed.reports.filter((r) => !r.id.startsWith('rep-seed-'))
        : INITIAL_COMMUNITY_STATE.reports,
      comments: Array.isArray(parsed.comments)
        ? parsed.comments.filter((c) => !c.id.startsWith('cmt-seed-'))
        : INITIAL_COMMUNITY_STATE.comments,
      reviews: Array.isArray(parsed.reviews)
        ? parsed.reviews.filter((r) => !r.id.startsWith('rev-seed-'))
        : INITIAL_COMMUNITY_STATE.reviews,
      helpfulQuestionIds: Array.isArray(parsed.helpfulQuestionIds)
        ? parsed.helpfulQuestionIds
        : [],
    };
  } catch {
    return INITIAL_COMMUNITY_STATE;
  }
}

export function saveCommunityState(state: CommunityState): void {
  localStorage.setItem(COMMUNITY_KEY, JSON.stringify(state));
}
