# Gemini AI Menu Description Generator - Setup Guide

## ✅ Implementation Complete!

The Gemini AI-powered menu description generation feature has been successfully integrated into your food delivery app.

## 🔑 Step 1: Get Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key (you can create multiple keys if needed)

## ⚙️ Step 2: Configure Your Backend

1. Open the `backend` folder
2. Open or create the `.env` file
3. Add your Gemini API key:

```env
JWT_SECRET="random#secret"
DATABASE_KEY="<your-database-key>"
STRIPE_SECRET_KEY="<your-stripe-secret-key>"
GEMINI_API="your-gemini-api-key-here"
```

**Important:** Replace `your-gemini-api-key-here` with your actual Gemini API key. The environment variable name is `GEMINI_API` (not `GEMINI_API_KEY`).

## 🚀 Step 3: Restart Your Backend Server

1. Stop your backend server (if running)
2. Restart it:

```bash
cd backend
npm run server
```

## 📝 Step 4: How to Use

1. Open your admin panel (usually at `http://localhost:5174`)
2. Navigate to the "Add" page
3. **Upload an image** for your food item (required for AI description generation)
4. Click the **"✨ Generate with Gemini AI"** button next to the description field
5. Wait a few seconds for Gemini AI to analyze the image and generate an appealing description
6. Review and edit the generated description if needed
7. Fill in the product name, category, and price
8. Complete the form and add your food item!

**Note:** The AI description is now generated based on the uploaded image, not the product name. Make sure to upload a clear, high-quality image of your food item for best results.

## 🤖 Model Information

The implementation uses **Gemini 2.5 Flash** (with fallback to **Gemini 1.5 Flash**) model, which is:
- ✅ Fast and cost-efficient
- ✅ Optimized for high throughput
- ✅ Supports vision/image analysis tasks
- ✅ Stable and reliable
- ✅ Can analyze images and generate descriptions

**To use a different model**, edit `backend/controllers/geminiController.js`:
- `gemini-2.5-flash` (current - recommended, best vision support)
- `gemini-1.5-flash` (fallback - stable, good vision support)
- `gemini-1.5-pro` (more powerful, slower, excellent vision)
- `gemini-2.0-flash-exp` (experimental, newer features)

## 💰 Cost Information

- **Free Tier:** 15 requests per minute (very generous!)
- **Paid Tier:** Very affordable, pay-as-you-go
- **Model Used:** Gemini 1.5 Flash (cost-efficient)
- **Estimated Cost:** Most apps stay within free tier or $5-20/month
- **Per Request:** ~$0.0001-0.0005 per description

## 🎯 Features

- ✅ **Image-based AI description generation** - Analyzes uploaded food images using Gemini Vision API
- ✅ Automatic description generation based on visual analysis of the image
- ✅ Appetizing, professional descriptions (2-3 sentences)
- ✅ Optimized for food delivery apps
- ✅ Loading states and error handling
- ✅ Toast notifications for success/error feedback
- ✅ Beautiful Google-themed button design
- ✅ Supports JPEG, PNG, WebP, and GIF image formats

## 🐛 Troubleshooting

### "Gemini API key is not configured"
- Make sure you've added `GEMINI_API` to your `.env` file
- Restart your backend server after adding the key
- Check that there are no spaces or quotes around the key

### "Invalid Gemini API key"
- Verify your API key is correct
- Make sure you copied the entire key
- Verify the env variable name is `GEMINI_API` (not `GEMINI_API_KEY`)
- Check if the key has expired (create a new one if needed)

### "Failed to generate description"
- Check your internet connection
- Verify your API key is valid
- Check if you have exceeded the rate limit (15 requests/minute on free tier)
- Look at the backend console for detailed error messages

### Button is disabled
- Make sure you've uploaded an image first
- The button will be enabled once an image is selected

### Rate Limit Errors
- Free tier: 15 requests per minute
- If you exceed this, wait a minute and try again
- Consider upgrading to paid tier for higher limits

## 📚 API Endpoint

The feature uses this endpoint:
- **POST** `/api/gemini/generate-description`
- **Content-Type:** `multipart/form-data`
- **Body:** 
  - `image`: Image file (JPEG, PNG, WebP, or GIF)
- **Response:** 
  ```json
  {
    "success": true,
    "description": "Crisp romaine lettuce tossed with tender grilled chicken, parmesan cheese, and our signature Caesar dressing. A classic favorite that's both satisfying and delicious."
  }
  ```

## 🔒 Security Note

Never commit your `.env` file to version control. It should already be in `.gitignore`.

## 📖 Additional Resources

- [Google AI Studio](https://makersuite.google.com/) - Get API keys and test models
- [Gemini API Documentation](https://ai.google.dev/docs)
- [Gemini Models Overview](https://ai.google.dev/models/gemini)
- [Node.js Quickstart](https://ai.google.dev/tutorials/node_quickstart)

## 🎨 Customization

### Change the Model
Edit `backend/controllers/geminiController.js` line 30:
```javascript
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' }); // Use Pro model
```

### Customize the Prompt
Edit the prompt in `backend/controllers/geminiController.js` to change how descriptions are generated.

### Adjust Description Length
Modify the prompt requirements to generate longer or shorter descriptions.

---

**Need help?** Check the backend console logs for detailed error messages.

