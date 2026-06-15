const ROLES = {
  GUEST: 'guest',
  APPLICANT: 'applicant',
  EMPLOYER: 'employer',
  ADMIN: 'admin',
};

const JOB_STATUS = {
  LOOKING: 'looking',
  OPEN: 'open',
  NOT_LOOKING: 'not_looking',
};

const JOB_STATUS_LABELS = {
  looking: '🟢 Ищу работу',
  open: '🟡 Рассматриваю предложения',
  not_looking: '🔴 Не ищу работу',
};

const AUTH_PROVIDERS = {
  LOCAL: 'local',
  GOOGLE: 'google',
  GITHUB: 'github',
  TELEGRAM: 'telegram',
};

const NOTIFICATION_TYPES = {
  LIKE: 'like',
  COMMENT: 'comment',
  MESSAGE: 'message',
  NEWS: 'news',
  SYSTEM: 'system',
};

const AD_TYPES = {
  BANNER: 'banner',
  PROFILE_PROMOTION: 'profile_promotion',
  PROJECT_PROMOTION: 'project_promotion',
};

const AD_PLACEMENTS = {
  HOME_TOP: 'home_top',
  HOME_MIDDLE: 'home_middle',
  PROFILE_SIDEBAR: 'profile_sidebar',
  PROJECTS_TOP: 'projects_top',
  SPECIALISTS_TOP: 'specialists_top',
};

module.exports = {
  ROLES,
  JOB_STATUS,
  JOB_STATUS_LABELS,
  AUTH_PROVIDERS,
  NOTIFICATION_TYPES,
  AD_TYPES,
  AD_PLACEMENTS,
};
