const express = require('express');
const profileController = require('../controllers/profile.controller');
const { protect } = require('../middleware/auth.middleware');
const { uploadCertificate } = require('../middleware/upload.middleware');

const skillsRouter = express.Router();
skillsRouter.post('/', protect, profileController.addSkill);
skillsRouter.delete('/:id', protect, profileController.deleteSkill);

const experiencesRouter = express.Router();
experiencesRouter.post('/', protect, profileController.addExperience);
experiencesRouter.put('/:id', protect, profileController.updateExperience);
experiencesRouter.delete('/:id', protect, profileController.deleteExperience);

const educationRouter = express.Router();
educationRouter.post('/', protect, profileController.addEducation);
educationRouter.put('/:id', protect, profileController.updateEducation);
educationRouter.delete('/:id', protect, profileController.deleteEducation);

const certificatesRouter = express.Router();
certificatesRouter.post('/', protect, uploadCertificate, profileController.addCertificate);
certificatesRouter.delete('/:id', protect, profileController.deleteCertificate);

const savedRouter = express.Router();
savedRouter.get('/', protect, profileController.getSavedCandidates);
savedRouter.post('/:applicantId', protect, profileController.saveCandidate);

module.exports = {
  skillsRouter,
  experiencesRouter,
  educationRouter,
  certificatesRouter,
  savedRouter,
};
