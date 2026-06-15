const Profile = require('../models/Profile');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Project = require('../models/Project');

const searchProfiles = async (query) => {
  const {
    search,
    country,
    city,
    profession,
    skills,
    jobStatus,
    experience,
    page = 1,
    limit = 12,
  } = query;

  const filter = { isPublic: true };
  if (country) filter.country = new RegExp(country, 'i');
  if (city) filter.city = new RegExp(city, 'i');
  if (profession) filter.profession = new RegExp(profession, 'i');
  if (jobStatus) filter.jobStatus = jobStatus;

  if (search) {
    filter.$or = [
      { firstName: new RegExp(search, 'i') },
      { lastName: new RegExp(search, 'i') },
      { profession: new RegExp(search, 'i') },
      { shortDescription: new RegExp(search, 'i') },
    ];
  }

  let profileIds = null;

  if (skills) {
    const skillNames = skills.split(',').map((s) => s.trim()).filter(Boolean);
    if (skillNames.length) {
      const skillDocs = await Skill.find({
        name: { $in: skillNames.map((n) => new RegExp(`^${n}$`, 'i')) },
      }).distinct('profileId');
      profileIds = skillDocs;
    }
  }

  if (experience) {
    const expYears = parseInt(experience, 10);
    if (!isNaN(expYears)) {
      const cutoff = new Date();
      cutoff.setFullYear(cutoff.getFullYear() - expYears);
      const expProfileIds = await Experience.distinct('profileId', {
        startDate: { $lte: cutoff },
      });
      profileIds = profileIds
        ? profileIds.filter((id) => expProfileIds.some((eid) => eid.equals(id)))
        : expProfileIds;
    }
  }

  if (profileIds) {
    filter._id = { $in: profileIds };
  }

  const skip = (parseInt(page, 10) - 1) * parseInt(limit, 10);
  const total = await Profile.countDocuments(filter);
  const profiles = await Profile.find(filter)
    .sort({ viewsCount: -1, createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit, 10));

  const enriched = await Promise.all(
    profiles.map(async (profile) => {
      const profileSkills = await Skill.find({ profileId: profile._id }).limit(5);
      return { ...profile.toObject(), skills: profileSkills };
    })
  );

  return {
    profiles: enriched,
    pagination: {
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      total,
      pages: Math.ceil(total / parseInt(limit, 10)),
    },
  };
};

const searchProjects = async (query) => {
  const {
    search,
    technology,
    sort = 'newest',
    page = 1,
    limit = 12,
  } = query;

  const filter = { isPublished: true };

  if (search) {
    filter.$or = [
      { title: new RegExp(search, 'i') },
      { description: new RegExp(search, 'i') },
      { technologies: new RegExp(search, 'i') },
    ];
  }

  if (technology) {
    filter.technologies = new RegExp(technology, 'i');
  }

  const sortMap = {
    popular: { likesCount: -1 },
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    most_commented: { commentsCount: -1 },
  };

  const skip = (parseInt(page, 10) - 1) * parseInt(limit, 10);
  const total = await Project.countDocuments(filter);
  const projects = await Project.find(filter)
    .sort(sortMap[sort] || sortMap.newest)
    .skip(skip)
    .limit(parseInt(limit, 10))
    .populate('authorId', 'email role');

  return {
    projects,
    pagination: {
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      total,
      pages: Math.ceil(total / parseInt(limit, 10)),
    },
  };
};

module.exports = { searchProfiles, searchProjects };
