# 🚀 AI Stock Analyzer - Indian Market Dashboard

A futuristic AI-powered stock market analysis dashboard focused on the Indian stock market (NSE & BSE). Built with pure HTML, CSS, and JavaScript - no backend required!

## ✨ Features

### 📊 Live Market Dashboard
- Real-time indices tracking (NIFTY 50, BANK NIFTY, SENSEX)
- Top gainers, losers, and most active stocks
- Auto-refresh every 5 seconds
- Market status indicator (OPEN/CLOSED)

### 🔍 Stock Search & Analysis
- Search for Indian stocks (RELIANCE, TCS, INFY, etc.)
- Real-time price updates
- Price change indicators with color coding
- Volume information

### 🤖 AI Insights (Rule-Based)
- Momentum analysis
- Support and resistance levels
- Volume-based insights
- Trend identification
- Risk assessment

### 📈 Interactive Charts
- Multiple timeframes (1D, 1W, 1M, 3M, 1Y)
- Smooth animations
- Responsive design
- Built with Chart.js

### 📋 F&O Insights
- Open Interest analysis
- Put-Call Ratio (PCR)
- Option chain visualization
- Bullish/Bearish signals

### 📰 Market News
- Latest stock market news
- Sentiment analysis (Positive/Negative/Neutral)
- Real-time updates

### ⭐ Watchlist
- Add/remove stocks
- Stored in localStorage
- Real-time price updates
- Quick access to favorite stocks

### 🤖 AI Market Assistant (NEW)
- OpenAI GPT-3.5 powered chatbot
- Stock analysis and predictions
- Market trend insights
- Investment guidance with disclaimers
- Technical analysis explanations
- No backend required
- Demo mode without API key

### 🔄 Auto Refresh Engine
- Data updates every 5 seconds automatically
- Smooth transitions between updates
- Market hours awareness

## 🎨 Design & UI

### Futuristic Theme
- **Background**: Deep space (#020617)
- **Primary**: Purple (#7C3AED)
- **Accent**: Cyan (#06B6D4)
- **Success**: Green (#22C55E)
- **Danger**: Red (#EF4444)
- **Text**: White (#F8FAFC)

### Visual Effects
- Glassmorphism cards
- Glowing borders
- Smooth transitions
- Hover animations
- Gradient backgrounds
- Responsive layout

## 🌐 Real-Time Data Integration

### 📡 Smart Data Sources
The dashboard uses an **intelligent data fetching system** with automatic failover:

#### 🥇 Primary Data Source
1. **Yahoo Finance** - Real-time market data (when available)
   - No API key required
   - Unlimited requests
   - Real Indian stock prices
   - Rate limited during high traffic

#### 🔄 Enhanced Fallback
2. **Enhanced Mock Data** - Realistic price simulation
   - Based on actual stock price ranges
   - Realistic volume and changes
   - Smooth transitions between updates
   - Always available

#### �️ Final Fallback
3. **Basic Mock Data** - Static demonstration
   - Fixed prices for testing
   - Manual toggle option
   - Always available

### 🎯 Data Quality Indicators

#### **🟢 Live Data** (Yahoo Finance)
- Real market prices
- Actual trading volumes
- Real percentage changes
- Market hours dependent

#### **🔵 Enhanced Mock** (Fallback)
- Realistic price ranges
- Simulated market movements
- Volume variations
- Always available

#### **� Basic Mock** (Manual)
- Static demonstration data
- No real-time updates
- For testing purposes only

### 🔧 How It Works

#### **Smart Fetching Logic**
```
1. Try Yahoo Finance API
   ├── Success → Show real data
   └── Failed → Enhanced mock data
2. Enhanced mock uses realistic base prices
3. Manual toggle between sources
4. Always shows data quality indicator
```

#### **Error Handling**
- **Rate limiting** handled gracefully
- **Network errors** automatic fallback
- **API failures** seamless transition
- **Data validation** prevents crashes

### 📊 Current Status

The dashboard shows:
- **🟢 Real Data** when Yahoo Finance works
- **🔵 Enhanced Mock** when rate limited
- **🔴 Basic Mock** when manually selected
- **📊 Data Quality** indicator showing source

### 🎮 User Controls

#### **Toggle Data Source**
- **🔄 Toggle Data** button in header
- Switch between real and mock data
- Visual feedback on current source
- Persistent selection during session

#### **Quality Indicators**
- **Live** - Real market data
- **Enhanced** - Realistic simulation  
- **Mock** - Basic demonstration

### 🤖 AI Market Assistant

#### **OpenAI-Powered Chatbot**
- **Real-time AI responses** powered by OpenAI GPT-3.5
- **Stock market expertise** specialized for Indian markets
- **No backend required** - direct frontend integration
- **Context-aware conversations** with message history

#### **AI Capabilities**
- **📈 Stock Analysis**: Individual stock predictions and analysis
- **📊 Market Trends**: Current market outlook and sector analysis  
- **💰 Investment Guidance**: Portfolio strategies and risk management
- **🔍 Technical Analysis**: Chart patterns and indicators explained
- **📰 Market News**: Interpretation of market events
- **🎯 Risk Assessment**: Investment risk evaluation

#### **Smart Features**
- **Quick Actions**: Pre-defined questions for instant answers
- **Typing Indicators**: Real-time response feedback
- **Message History**: Context-aware conversations
- **Demo Mode**: Works without API key using mock responses
- **Professional Disclaimers**: Responsible AI with financial warnings

#### **Setup Instructions**
```javascript
// Add your OpenAI API key in script.js
const OPENAI_CONFIG = {
    apiKey: 'your-openai-api-key-here',
    model: 'gpt-3.5-turbo',
    maxTokens: 500,
    temperature: 0.7
};
```

#### **Usage Examples**
- "Analyze RELIANCE stock"
- "What is the current market trend?"
- "Give investment advice for beginners"
- "Explain technical analysis"
- "Predict TCS stock movement"

#### **Safety Features**
- **Educational Focus**: Analysis and insights, not direct advice
- **Risk Disclaimers**: Every response includes appropriate warnings
- **Professional Guidelines**: Follows financial AI best practices
- **Fallback System**: Mock responses when API unavailable

## 🚀 Quick Start

### Option 1: Using Makefile
```bash
# Clone or download the project
# Navigate to project directory
cd stock-analyzer

# Start development server
make serve

# Open http://localhost:8080 in your browser
```

### Option 2: Manual Setup
```bash
# Navigate to project directory
cd stock-analyzer

# Start Python server
python3 -m http.server 8000
# or
python -m http.server 8000

# Open http://localhost:8000 in your browser
```

### Option 3: Direct File Opening
Simply open `index.html` in your web browser - no server required!

## 📁 Project Structure

```
stock-analyzer/
├── index.html          # Main HTML file with all sections
├── style.css           # Complete styling and animations
├── script.js           # All functionality and logic
├── Makefile            # Project management commands
└── README.md           # This documentation
```

## 🌐 Deployment Instructions

### Hostinger Deployment
1. **Download** all files to your computer
2. **Login** to your Hostinger control panel
3. **Navigate** to File Manager
4. **Go to** `public_html` directory
5. **Upload** these files:
   - `index.html`
   - `style.css`
   - `script.js`
6. **Visit** your domain - the dashboard is live!

### Other Hosting Options
The project works on any web hosting service that supports static files:
- Netlify
- Vercel
- GitHub Pages
- Firebase Hosting
- Any shared hosting

## 🛠️ Available Commands

```bash
make help          # Show all available commands
make serve         # Start local server (port 8080)
make dev           # Start development server (port 8000)
make build         # Prepare for production
make test          # Run basic checks
make deploy        # Show deployment instructions
make info          # Project information
make status        # Check project status
make clean         # Clean temporary files
```

## 📱 Stock Symbols Available

The dashboard includes mock data for these popular Indian stocks:
- **RELIANCE** - Reliance Industries Ltd
- **TCS** - Tata Consultancy Services
- **INFY** - Infosys Ltd
- **HDFC** - HDFC Bank Ltd
- **ICICI** - ICICI Bank Ltd
- **KOTAK** - Kotak Mahindra Bank
- **SBIN** - State Bank of India
- **BHARTIARTL** - Bharti Airtel Ltd
- **AXISBANK** - Axis Bank Ltd
- **MARUTI** - Maruti Suzuki India Ltd
- **HINDUNILVR** - Hindustan Unilever Ltd
- **ITC** - ITC Ltd
- **ASIANPAINT** - Asian Paints Ltd
- **DMART** - Avenue Supermarts Ltd
- **BAJFINANCE** - Bajaj Finance Ltd

## 🔧 Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations
- **Vanilla JavaScript** - No frameworks required
- **Chart.js** - CDN for charting (v4.x)
- **Google Fonts** - Inter font family

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Performance
- **Fast loading** - Minimal dependencies
- **CDN resources** - Optimized delivery
- **Efficient updates** - Smart DOM manipulation
- **Responsive** - Works on all devices

## 🔄 Auto-Refresh System

The dashboard automatically updates every 5 seconds:
- Market indices
- Stock prices
- Top movers
- F&O data
- Watchlist items

## 💾 Data Storage

- **Watchlist**: Saved in browser localStorage
- **Session data**: Temporary during browser session
- **No backend**: Everything runs in the browser
- **No database**: All data is simulated/mock

## 🎯 Key Features Explained

### AI Insights System
The AI insights are generated using rule-based algorithms:
- **Price momentum** analysis
- **Volume pattern** recognition
- **Technical indicators** (support/resistance)
- **Market sentiment** assessment

### Chart Functionality
- **Multiple timeframes** for different analysis periods
- **Smooth animations** for better UX
- **Interactive tooltips** for data points
- **Responsive sizing** for all screens

### F&O Analysis
- **Open Interest** tracking
- **Put-Call Ratio** calculations
- **Option chain** visualization
- **Market sentiment** indicators

## 🚨 Important Notes

### Data Simulation
- All market data is **simulated/mock** for demonstration
- Prices change randomly within realistic ranges
- This is a **frontend-only** demonstration
- No real market data integration

### Market Hours
- Market status is based on actual Indian market hours
- Monday-Friday: 9:15 AM to 3:30 PM IST
- Shows OPEN/CLOSED status automatically

### Browser Requirements
- Modern browser with JavaScript enabled
- Internet connection for CDN resources
- LocalStorage support for watchlist

## 🎨 Customization

### Colors
Edit the CSS variables in `style.css`:
```css
:root {
    --bg-primary: #020617;
    --primary: #7C3AED;
    --accent: #06B6D4;
    --success: #22C55E;
    --danger: #EF4444;
    --text: #F8FAFC;
}
```

### Stocks
Add more stocks in `script.js`:
```javascript
const mockStocks = {
    'NEWSTOCK': { 
        name: 'New Stock Company', 
        price: 1000.00, 
        change: 1.5, 
        volume: '10M' 
    }
};
```

## 🤝 Contributing

This is a demonstration project. Feel free to:
- Fork the repository
- Make improvements
- Add new features
- Submit pull requests

## 📄 License

MIT License - Free to use and modify

## 🆘 Support

For any issues:
1. Check browser console for errors
2. Ensure JavaScript is enabled
3. Verify all files are uploaded correctly
4. Test with different browsers

## 🌟 Enjoy Your AI Stock Dashboard!

Experience the future of stock market analysis with this cutting-edge dashboard. Perfect for tracking Indian markets with AI-powered insights!
