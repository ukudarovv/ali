const Profile = require('../models/Profile');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Education = require('../models/Education');
const Certificate = require('../models/Certificate');
const Project = require('../models/Project');
const SavedCandidate = require('../models/SavedCandidate');
const User = require('../models/User');
const { searchProfiles } = require('../services/search.service');
const { getUploadedPath, deleteFile } = require('../services/file.service');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { ROLES } = require('../utils/constants');

const getMyProfile = async (userId) => {
  const profile = await Profile.findOne({ userId });
  if (!profile) throw new AppError('Профиль не найден', 404);
  return profile;
};

const getProfileDetails = async (profile) => {
  const [skills, experiences, education, certificates, projects] = await Promise.all([
    Skill.find({ profileId: profile._id }),
    Experience.find({ profileId: profile._id }).sort({ startDate: -1 }),
    Education.find({ profileId: profile._id }).sort({ startDate: -1 }),
    Certificate.find({ profileId: profile._id }).sort({ receivedDate: -1 }),
    Project.find({ authorId: profile.userId, isPublished: true }).sort({ createdAt: -1 }),
  ]);
  return { skills, experiences, education, certificates, projects };
};

exports.getProfiles = asyncHandler(async (req, res) => {
  const result = await searchProfiles(req.query);
  res.json({ success: true, data: result });
});

exports.getProfileByUsername = asyncHandler(async (req, res) => {
  const profile = await Profile.findOne({ username: req.params.username.toLowerCase(), isPublic: true });
  if (!profile) throw new AppError('Профиль не найден', 404);

  profile.viewsCount += 1;
  await profile.save();

  const details = await getProfileDetails(profile);
  res.json({ success: true, data: { profile, ...details } });
});

exports.getMyProfile = asyncHandler(async (req, res) => {
  const profile = await getMyProfile(req.user._id);
  const details = await getProfileDetails(profile);
  res.json({ success: true, data: { profile, ...details } });
});

exports.updateMyProfile = asyncHandler(async (req, res) => {
  const profile = await getMyProfile(req.user._id);
  const allowed = [
    'username', 'firstName', 'lastName', 'profession', 'shortDescription',
    'about', 'country', 'city', 'jobStatus', 'contacts', 'socialLinks', 'isPublic',
  ];

  for (const key of allowed) {
    if (req.body[key] !== undefined) {
      if (key === 'username' && req.body.username) {
        profile.username = req.body.username.toLowerCase().trim();
      } else {
        profile[key] = req.body[key];
      }
    }
  }

  await profile.save();
  res.json({ success: true, data: profile });
});

exports.uploadAvatar = asyncHandler(async (req, res) => {
  if (!req.file) throw new AppError('Файл не загружен', 400);
  const profile = await getMyProfile(req.user._id);
  if (profile.avatar) deleteFile(profile.avatar);
  profile.avatar = getUploadedPath(req, 'avatars');
  await profile.save();
  res.json({ success: true, data: { avatar: profile.avatar } });
});

exports.uploadBanner = asyncHandler(async (req, res) => {
  if (!req.file) throw new AppError('Файл не загружен', 400);
  const profile = await getMyProfile(req.user._id);
  if (profile.banner) deleteFile(profile.banner);
  profile.banner = getUploadedPath(req, 'banners');
  await profile.save();
  res.json({ success: true, data: { banner: profile.banner } });
});

exports.uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) throw new AppError('Файл не загружен', 400);
  const profile = await getMyProfile(req.user._id);
  if (profile.resumePdf) deleteFile(profile.resumePdf);
  profile.resumePdf = getUploadedPath(req, 'resumes');
  await profile.save();
  res.json({ success: true, data: { resumePdf: profile.resumePdf } });
});

exports.getSkills = asyncHandler(async (req, res) => {
  const skills = await Skill.find({ profileId: req.params.profileId });
  res.json({ success: true, data: skills });
});

exports.addSkill = asyncHandler(async (req, res) => {
  const profile = await getMyProfile(req.user._id);
  const skill = await Skill.create({ profileId: profile._id, name: req.body.name.trim() });
  res.status(201).json({ success: true, data: skill });
});

exports.deleteSkill = asyncHandler(async (req, res) => {
  const profile = await getMyProfile(req.user._id);
  const skill = await Skill.findOne({ _id: req.params.id, profileId: profile._id });
  if (!skill) throw new AppError('Навык не найден', 404);
  await skill.deleteOne();
  res.json({ success: true, message: 'Навык удалён' });
});

exports.addExperience = asyncHandler(async (req, res) => {
  const profile = await getMyProfile(req.user._id);
  const exp = await Experience.create({ ...req.body, profileId: profile._id });
  res.status(201).json({ success: true, data: exp });
});

exports.updateExperience = asyncHandler(async (req, res) => {
  const profile = await getMyProfile(req.user._id);
  const exp = await Experience.findOneAndUpdate(
    { _id: req.params.id, profileId: profile._id },
    req.body,
    { new: true, runValidators: true }
  );
  if (!exp) throw new AppError('Опыт не найден', 404);
  res.json({ success: true, data: exp });
});

exports.deleteExperience = asyncHandler(async (req, res) => {
  const profile = await getMyProfile(req.user._id);
  const exp = await Experience.findOneAndDelete({ _id: req.params.id, profileId: profile._id });
  if (!exp) throw new AppError('Опыт не найден', 404);
  res.json({ success: true, message: 'Опыт удалён' });
});

exports.addEducation = asyncHandler(async (req, res) => {
  const profile = await getMyProfile(req.user._id);
  const edu = await Education.create({ ...req.body, profileId: profile._id });
  res.status(201).json({ success: true, data: edu });
});

exports.updateEducation = asyncHandler(async (req, res) => {
  const profile = await getMyProfile(req.user._id);
  const edu = await Education.findOneAndUpdate(
    { _id: req.params.id, profileId: profile._id },
    req.body,
    { new: true, runValidators: true }
  );
  if (!edu) throw new AppError('Образование не найдено', 404);
  res.json({ success: true, data: edu });
});

exports.deleteEducation = asyncHandler(async (req, res) => {
  const profile = await getMyProfile(req.user._id);
  const edu = await Education.findOneAndDelete({ _id: req.params.id, profileId: profile._id });
  if (!edu) throw new AppError('Образование не найдено', 404);
  res.json({ success: true, message: 'Образование удалено' });
});

exports.addCertificate = asyncHandler(async (req, res) => {
  const profile = await getMyProfile(req.user._id);
  const cert = await Certificate.create({
    profileId: profile._id,
    title: req.body.title,
    receivedDate: req.body.receivedDate,
    image: req.file ? getUploadedPath(req, 'certificates') : '',
  });
  res.status(201).json({ success: true, data: cert });
});

exports.deleteCertificate = asyncHandler(async (req, res) => {
  const profile = await getMyProfile(req.user._id);
  const cert = await Certificate.findOne({ _id: req.params.id, profileId: profile._id });
  if (!cert) throw new AppError('Сертификат не найден', 404);
  if (cert.image) deleteFile(cert.image);
  await cert.deleteOne();
  res.json({ success: true, message: 'Сертификат удалён' });
});

exports.saveCandidate = asyncHandler(async (req, res) => {
  if (req.user.role !== ROLES.EMPLOYER) throw new AppError('Только для работодателей', 403);
  const applicant = await User.findById(req.params.applicantId);
  if (!applicant || applicant.role !== ROLES.APPLICANT) throw new AppError('Кандидат не найден', 404);

  const saved = await SavedCandidate.findOneAndUpdate(
    { employerId: req.user._id, applicantId: applicant._id },
    { note: req.body.note || '' },
    { upsert: true, new: true }
  );
  res.json({ success: true, data: saved });
});

exports.getSavedCandidates = asyncHandler(async (req, res) => {
  if (req.user.role !== ROLES.EMPLOYER) throw new AppError('Только для работодателей', 403);
  const saved = await SavedCandidate.find({ employerId: req.user._id });
  const profiles = await Profile.find({ userId: { $in: saved.map((s) => s.applicantId) } });
  res.json({ success: true, data: { saved, profiles } });
});
