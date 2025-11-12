import express from 'express';
import { generateDescription } from '../controllers/geminiController.js';

const geminiRouter = express.Router();

// Generate food description using Gemini AI
geminiRouter.post('/generate-description', generateDescription);

export default geminiRouter;

