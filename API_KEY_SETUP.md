# 🔑 OpenAI API Key Setup Guide

## 📋 Getting Your OpenAI API Key

### Step 1: Create OpenAI Account
1. Visit [https://platform.openai.com](https://platform.openai.com)
2. Click "Sign up" and create a free account
3. Verify your email address

### Step 2: Generate API Key
1. Go to [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Click "Create new secret key"
3. Give your key a descriptive name (e.g., "Stock Analyzer AI")
4. Copy the generated key (starts with `sk-proj-`)

### Step 3: Add Key to Your Project

#### Method 1: Edit the JavaScript File
1. Open `script.js` in a text editor
2. Find this section (around line 13):
```javascript
const OPENAI_CONFIG = {
    apiKey: 'sk-proj-...', // User needs to add their API key
    model: 'gpt-3.5-turbo',
    maxTokens: 500,
    temperature: 0.7
};
```
3. Replace `'sk-proj-...'` with your actual API key:
```javascript
const OPENAI_CONFIG = {
    apiKey: 'sk-your-actual-api-key-here',
    model: 'gpt-3.5-turbo',
    maxTokens: 500,
    temperature: 0.7
};
```

#### Method 2: Browser Console (Temporary)
1. Open your stock analyzer in browser
2. Open Developer Tools (F12)
3. Go to Console tab
4. Run this command:
```javascript
OPENAI_CONFIG.apiKey = 'sk-your-actual-api-key-here';
```

### Step 4: Test the Integration
1. Refresh your stock analyzer page
2. Go to the AI Chatbot section
3. Ask a question like "What is the market trend?"
4. You should see real AI responses instead of demo responses

## 💰 Pricing Information

### OpenAI API Costs (GPT-3.5-turbo)
- **Input Tokens**: ~$0.001 per 1K tokens
- **Output Tokens**: ~$0.002 per 1K tokens
- **Typical Cost**: ~$0.002-0.01 per AI response

### Free Tier
- New accounts get **$5 free credit**
- Enough for ~500-1000 AI responses
- Perfect for testing and personal use

### Cost Management
- Each response uses ~200-500 tokens
- Monitor usage in OpenAI dashboard
- Set spending limits if needed

## 🔒 Security Best Practices

### ✅ Do's
- Keep your API key private
- Use environment variables in production
- Monitor your API usage regularly
- Regenerate keys if compromised

### ❌ Don'ts
- Don't commit API keys to Git
- Don't share keys publicly
- Don't use in client-side production code
- Don't hardcode keys in multiple places

## 🛠️ Advanced Configuration

### Customizing AI Behavior
```javascript
const OPENAI_CONFIG = {
    apiKey: 'sk-your-key-here',
    model: 'gpt-3.5-turbo',        // or 'gpt-4' for better responses
    maxTokens: 500,                // Response length limit
    temperature: 0.7,             // Creativity (0.0-1.0)
    topP: 1.0,                    // Nucleus sampling
    frequencyPenalty: 0.0,        // Repetition penalty
    presencePenalty: 0.0          // Presence penalty
};
```

### Model Options
- **gpt-3.5-turbo**: Fast, affordable, good for most use cases
- **gpt-4**: Higher quality, more expensive, better for complex analysis
- **gpt-4-turbo**: Latest model, best performance

## 🚨 Troubleshooting

### Common Issues

#### "API quota exceeded" (Error 429)
**Cause**: Your OpenAI account has run out of credits or hit usage limits

**Solutions**:
1. **Check Billing**: Go to [OpenAI Billing](https://platform.openai.com/account/billing)
2. **Add Payment Method**: Add a credit card or payment method
3. **Monitor Usage**: Check your usage in [OpenAI Usage](https://platform.openai.com/usage)
4. **Wait for Reset**: Free credits reset monthly (check your billing cycle)
5. **Upgrade Plan**: Consider a paid plan for higher limits

**Current Status**: The dashboard will show "🔴 Quota Exceeded" and use demo responses

#### "Invalid API Key" (Error 401)
- Check if key is copied correctly
- Ensure key is active and not expired
- Verify key permissions

#### "Rate Limit Exceeded" (Error 429)
- Wait a few minutes and try again
- Check your usage limits
- Consider upgrading your plan

#### "Insufficient Credits"
- Add payment method to your OpenAI account
- Purchase additional credits
- Wait for monthly reset (free tier)

#### "CORS Error"
- OpenAI API works from browser in most cases
- If issues occur, the demo mode will activate automatically

### Demo Mode Fallback
- If API key is not set or invalid
- Smart mock responses based on keywords
- Full functionality maintained
- Clear notification about demo mode

## 📞 Support

### OpenAI Documentation
- [API Reference](https://platform.openai.com/docs/api-reference)
- [Chat Completions](https://platform.openai.com/docs/api-reference/chat)
- [Pricing](https://openai.com/pricing)

### Project Support
- Check the README.md for project features
- Review the code comments for implementation details
- Test with demo mode first to understand functionality

---

**🎯 Quick Start**: Add your API key, refresh the page, and start chatting with your AI Market Assistant!
