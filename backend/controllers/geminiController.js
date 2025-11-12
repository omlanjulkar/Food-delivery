import { GoogleGenerativeAI } from '@google/generative-ai';
import 'dotenv/config';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API || "AIzaSyBNtdaa-FO9bssGud737uraCLnoSQ5BRWo");

// Generate food description using Gemini 2.5 Flash
const generateDescription = async (req, res) => {
    try {
        const { name, category } = req.body;

        // Validate input
        if (!name || !category) {
            return res.json({
                success: false,
                message: 'Food name and category are required'
            });
        }

        // Check if API key is configured
        if (!process.env.GEMINI_API) {
            return res.json({
                success: false,
                message: 'Gemini API key is not configured. Please add GEMINI_API to your .env file'
            });
        }

        // Get the Gemini Flash model
        // Try gemini-2.5-flash first, fallback to gemini-1.5-flash if not available
        // Available models: gemini-1.5-flash, gemini-1.5-pro, gemini-2.0-flash-exp, gemini-2.5-flash
        let model;
        try {
            model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
        } catch (error) {
            // Fallback to stable version if 2.5-flash is not available
            model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        }

        // Create prompt for description generation
        const prompt = `Generate an appealing, appetizing description for a food item in a food delivery app.

Food Name: ${name}
Category: ${category}

Requirements:
- Write 2-3 sentences maximum
- Highlight key ingredients and flavors
- Make it mouth-watering and appealing
- Keep it professional and concise
- Focus on taste, texture, and appeal
- Use engaging language that makes customers want to order

Generate only the description text, nothing else. Do not include any prefixes, labels, or additional text. Just the description:`;

        // Generate description using Gemini
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const description = response.text().trim();

        // Clean up the description (remove any markdown formatting if present)
        const cleanDescription = description
            .replace(/^\*\*|\*\*$/g, '') // Remove bold markers
            .replace(/^#+\s*/, '') // Remove markdown headers
            .replace(/\n{2,}/g, ' ') // Replace multiple newlines with space
            .trim();

        res.json({
            success: true,
            description: cleanDescription
        });

    } catch (error) {
        console.error('Error generating description with Gemini:', error);
        
        // Handle specific Gemini API errors
        if (error.message?.includes('API_KEY')) {
            return res.json({
                success: false,
                message: 'Invalid Gemini API key. Please check your GEMINI_API in .env file'
            });
        }

        if (error.message?.includes('QUOTA')) {
            return res.json({
                success: false,
                message: 'Gemini API quota exceeded. Please check your usage limits.'
            });
        }

        res.json({
            success: false,
            message: error.message || 'Failed to generate description. Please try again.'
        });
    }
};

export { generateDescription };

