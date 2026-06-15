const Project = require('../models/Project');
const Profile = require('../models/Profile');
const { searchProjects } = require('../services/search.service');
const { getUploadedPaths, deleteFile } = require('../services/file.service');
const slugify = require('../utils/slugify');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { ROLES } = require('../utils/constants');

const findProject = async (idOrSlug) => {
  let project = null;
  if (/^[0-9a-fA-F]{24}$/.test(idOrSlug)) {
    project = await Project.findById(idOrSlug);
  }
  if (!project) {
    project = await Project.findOne({ slug: idOrSlug });
  }
  if (!project) throw new AppError('Проект не найден', 404);
  return project;
};

const generateUniqueSlug = async (title) => {
  let base = slugify(title) || 'project';
  let slug = base;
  let counter = 1;
  while (await Project.findOne({ slug })) {
    slug = `${base}-${counter++}`;
  }
  return slug;
};

exports.getProjects = asyncHandler(async (req, res) => {
  const result = await searchProjects(req.query);
  res.json({ success: true, data: result });
});

exports.getProject = asyncHandler(async (req, res) => {
  const project = await findProject(req.params.id);
  if (!project.isPublished && (!req.user || !req.user._id.equals(project.authorId))) {
    throw new AppError('Проект не найден', 404);
  }
  project.viewsCount += 1;
  await project.save();

  const author = await Profile.findOne({ userId: project.authorId });
  res.json({ success: true, data: { project, author } });
});

exports.createProject = asyncHandler(async (req, res) => {
  const slug = await generateUniqueSlug(req.body.title);
  const project = await Project.create({
    ...req.body,
    slug,
    authorId: req.user._id,
  });
  res.status(201).json({ success: true, data: project });
});

exports.updateProject = asyncHandler(async (req, res) => {
  const project = await findProject(req.params.id);
  const isOwner = req.user._id.equals(project.authorId);
  const isAdmin = req.user.role === ROLES.ADMIN;
  if (!isOwner && !isAdmin) throw new AppError('Нет доступа', 403);

  Object.assign(project, req.body);
  if (req.body.title) {
    project.slug = await generateUniqueSlug(req.body.title);
  }
  await project.save();
  res.json({ success: true, data: project });
});

exports.deleteProject = asyncHandler(async (req, res) => {
  const project = await findProject(req.params.id);
  const isOwner = req.user._id.equals(project.authorId);
  const isAdmin = req.user.role === ROLES.ADMIN;
  if (!isOwner && !isAdmin) throw new AppError('Нет доступа', 403);

  project.screenshots.forEach((s) => deleteFile(s));
  await project.deleteOne();
  res.json({ success: true, message: 'Проект удалён' });
});

exports.uploadScreenshots = asyncHandler(async (req, res) => {
  const project = await findProject(req.params.id);
  if (!req.user._id.equals(project.authorId)) throw new AppError('Нет доступа', 403);
  if (!req.files || !req.files.length) throw new AppError('Файлы не загружены', 400);

  const paths = getUploadedPaths(req, 'projects');
  project.screenshots.push(...paths);
  await project.save();
  res.json({ success: true, data: { screenshots: project.screenshots } });
});
