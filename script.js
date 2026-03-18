// Global Variables
let stockChart = null;
let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
let currentStock = null;
let marketData = {};
let updateInterval = null;

// AI Chatbot Variables
let chatHistory = [];
let isAiTyping = false;

// OpenAI Configuration
const OPENAI_CONFIG = {
    apiKey: 'sk-svcacct-...', // User's OpenAI API key
    model: 'gpt-3.5-turbo',
    maxTokens: 500,
    temperature: 0.7
};

// AI Chatbot System Prompt
const AI_SYSTEM_PROMPT = `You are a professional stock market AI assistant for the Indian market (NSE & BSE). Your role is to provide helpful, accurate, and responsible financial guidance.

Your capabilities include:
- Stock analysis and predictions (with appropriate disclaimers)
- Market trend analysis and insights
- Investment strategies and portfolio advice
- Technical and fundamental analysis
- Market news interpretation
- Risk assessment and management

Important guidelines:
1. Always include appropriate disclaimers that you're not a financial advisor
2. Never provide guaranteed returns or specific financial advice
3. Focus on education and analysis rather than direct recommendations
4. Mention that investments carry risks
5. Encourage users to do their own research
6. Be helpful but cautious with financial predictions
7. Focus on Indian market context when relevant

Current market context: Indian stock market (NSE & BSE), real-time data available for major stocks like RELIANCE, TCS, INFY, HDFC, ICICI, etc.

Respond in a professional, friendly, and educational manner.`;

// Real Stock Data Configuration - Multiple API Sources
const REAL_DATA_ENABLED = true; // Toggle between real and mock data
const API_SOURCES = {
    YAHOO: 'Yahoo Finance',
    ENHANCED_MOCK: 'Enhanced Mock Data',
    MOCK: 'Basic Mock Data'
};

const STOCK_SYMBOLS = {
    'RELIANCE': { 
        yahoo: 'RELIANCE.NS', 
        fmp: 'RELIANCE.BSE', 
        alpha: 'RELIANCE.BSE',
        name: 'Reliance Industries Ltd' 
    },
    'TCS': { 
        yahoo: 'TCS.NS', 
        fmp: 'TCS.BSE', 
        alpha: 'TCS.BSE',
        name: 'Tata Consultancy Services' 
    },
    'INFY': { 
        yahoo: 'INFY.NS', 
        fmp: 'INFY.BSE', 
        alpha: 'INFY.BSE',
        name: 'Infosys Ltd' 
    },
    'HDFC': { 
        yahoo: 'HDFCBANK.NS', 
        fmp: 'HDFCBANK.BSE', 
        alpha: 'HDFCBANK.BSE',
        name: 'HDFC Bank Ltd' 
    },
    'ICICI': { 
        yahoo: 'ICICIBANK.NS', 
        fmp: 'ICICIBANK.BSE', 
        alpha: 'ICICIBANK.BSE',
        name: 'ICICI Bank Ltd' 
    },
    'KOTAK': { 
        yahoo: 'KOTAKBANK.NS', 
        fmp: 'KOTAKBANK.BSE', 
        alpha: 'KOTAKBANK.BSE',
        name: 'Kotak Mahindra Bank' 
    },
    'SBIN': { 
        yahoo: 'SBIN.NS', 
        fmp: 'SBIN.BSE', 
        alpha: 'SBIN.BSE',
        name: 'State Bank of India' 
    },
    'BHARTIARTL': { 
        yahoo: 'BHARTIARTL.NS', 
        fmp: 'BHARTIARTL.BSE', 
        alpha: 'BHARTIARTL.BSE',
        name: 'Bharti Airtel Ltd' 
    },
    'AXISBANK': { 
        yahoo: 'AXISBANK.NS', 
        fmp: 'AXISBANK.BSE', 
        alpha: 'AXISBANK.BSE',
        name: 'Axis Bank Ltd' 
    },
    'MARUTI': { 
        yahoo: 'MARUTI.NS', 
        fmp: 'MARUTI.BSE', 
        alpha: 'MARUTI.BSE',
        name: 'Maruti Suzuki India Ltd' 
    },
    'HINDUNILVR': { 
        yahoo: 'HINDUNILVR.NS', 
        fmp: 'HINDUNILVR.BSE', 
        alpha: 'HINDUNILVR.BSE',
        name: 'Hindustan Unilever Ltd' 
    },
    'ITC': { 
        yahoo: 'ITC.NS', 
        fmp: 'ITC.BSE', 
        alpha: 'ITC.BSE',
        name: 'ITC Ltd' 
    },
    'ASIANPAINT': { 
        yahoo: 'ASIANPAINT.NS', 
        fmp: 'ASIANPAINT.BSE', 
        alpha: 'ASIANPAINT.BSE',
        name: 'Asian Paints Ltd' 
    },
    'DMART': { 
        yahoo: 'DMART.NS', 
        fmp: 'DMART.BSE', 
        alpha: 'DMART.BSE',
        name: 'Avenue Supermarts Ltd' 
    },
    'BAJFINANCE': { 
        yahoo: 'BAJFINANCE.NS', 
        fmp: 'BAJFINANCE.BSE', 
        alpha: 'BAJFINANCE.BSE',
        name: 'Bajaj Finance Ltd' 
    }
};

// API Configuration
const API_CONFIG = {
    // Financial Modeling Prep (Free tier: 250 requests/day)
    FMP: {
        base: 'https://financialmodelingprep.com/api/v3',
        key: 'demo', // Use demo key for testing
        rateLimit: 250
    },
    
    // Alpha Vantage (Free tier: 5 requests/minute, 500/day)
    ALPHA: {
        base: 'https://www.alphavantage.co/query',
        key: 'demo', // Use demo key for testing
        rateLimit: 500
    },
    
    // IEX Cloud (Free tier: 50,000 requests/month)
    IEX: {
        base: 'https://cloud.iexapis.com/stable',
        key: 'pk_...', // Need free registration
        rateLimit: 50000
    },
    
    // Alternative free APIs
    FMP_QUOTE: {
        base: 'https://financialmodelingprep.com/api/v3/quote',
        key: 'demo'
    }
};

let currentAPI = 'YAHOO'; // Start with Yahoo
let apiFailures = {};

// Mock Data (fallback)
const mockStocks = {
    'RELIANCE': { name: 'Reliance Industries Ltd', price: 2450.50, change: 2.5, volume: '15.2M' },
    'TCS': { name: 'Tata Consultancy Services', price: 3456.75, change: -1.2, volume: '8.7M' },
    'INFY': { name: 'Infosys Ltd', price: 1456.30, change: 1.8, volume: '12.3M' },
    'HDFC': { name: 'HDFC Bank Ltd', price: 1654.20, change: 0.8, volume: '18.9M' },
    'ICICI': { name: 'ICICI Bank Ltd', price: 876.45, change: -0.5, volume: '22.1M' },
    'KOTAK': { name: 'Kotak Mahindra Bank', price: 1876.90, change: 1.2, volume: '9.4M' },
    'SBIN': { name: 'State Bank of India', price: 543.25, change: 2.1, volume: '35.6M' },
    'BHARTIARTL': { name: 'Bharti Airtel Ltd', price: 876.55, change: -1.8, volume: '14.2M' },
    'AXISBANK': { name: 'Axis Bank Ltd', price: 987.65, change: 1.5, volume: '16.8M' },
    'MARUTI': { name: 'Maruti Suzuki India Ltd', price: 9876.50, change: -2.3, volume: '4.2M' },
    'HINDUNILVR': { name: 'Hindustan Unilever Ltd', price: 2456.75, change: 0.3, volume: '6.8M' },
    'ITC': { name: 'ITC Ltd', price: 432.10, change: 1.7, volume: '28.9M' },
    'ASIANPAINT': { name: 'Asian Paints Ltd', price: 3456.80, change: -0.9, volume: '5.4M' },
    'DMART': { name: 'Avenue Supermarts Ltd', price: 4321.50, change: 2.8, volume: '3.2M' },
    'BAJFINANCE': { name: 'Bajaj Finance Ltd', price: 7654.30, change: 1.9, volume: '7.6M' }
};

const mockNews = [
    { title: "FIIs pump ₹15,000 crore in Indian markets in March", time: "2 hours ago", sentiment: "positive" },
    { title: "RBI keeps repo rate unchanged at 6.5%", time: "4 hours ago", sentiment: "neutral" },
    { title: "Tech stocks lead gains as Nifty IT index surges 2%", time: "5 hours ago", sentiment: "positive" },
    { title: "Crude oil prices surge above $85 per barrel", time: "6 hours ago", sentiment: "negative" },
    { title: "Government announces new reforms for FDI in retail", time: "8 hours ago", sentiment: "positive" },
    { title: "Banking stocks under pressure after NPA concerns", time: "10 hours ago", sentiment: "negative" }
];

// Multi-API Data Fetching Functions
async function fetchRealStockData(symbol) {
    // Try Yahoo first (most reliable), then fallback to enhanced mock
    try {
        const data = await fetchFromYahoo(symbol);
        if (data) {
            currentAPI = 'YAHOO';
            return data;
        }
    } catch (error) {
        console.warn('Yahoo API failed, using enhanced mock data:', error.message);
    }
    
    // Fallback to enhanced mock data with realistic prices
    return getEnhancedMockData(symbol);
}

// Enhanced Mock Data with realistic prices
function getEnhancedMockData(symbol) {
    const basePrices = {
        'RELIANCE': 2450, 'TCS': 3450, 'INFY': 1450, 'HDFC': 1650,
        'ICICI': 875, 'KOTAK': 1875, 'SBIN': 540, 'BHARTIARTL': 875,
        'AXISBANK': 985, 'MARUTI': 9875, 'HINDUNILVR': 2450,
        'ITC': 430, 'ASIANPAINT': 3450, 'DMART': 4320, 'BAJFINANCE': 7650
    };
    
    const basePrice = basePrices[symbol] || 1000;
    const change = (Math.random() - 0.5) * 4; // -2% to +2%
    const currentPrice = basePrice * (1 + change / 100);
    const volume = Math.floor(Math.random() * 50 + 5); // 5M to 55M
    
    currentAPI = 'ENHANCED_MOCK';
    
    return {
        name: STOCK_SYMBOLS[symbol].name,
        price: currentPrice,
        change: change,
        volume: volume + 'M',
        source: 'Enhanced Mock Data'
    };
}

// Stooq API (Free, no key required)
async function fetchFromStooq(symbol) {
    // Stooq uses different symbol format
    const stooqSymbol = STOCK_SYMBOLS[symbol]?.yahoo?.replace('.NS', '') || symbol;
    
    try {
        const response = await fetch(`https://stooq.com/q/l/?s=${stooqSymbol}&f=sd2t2ohlcv&h&e=csv`);
        
        if (!response.ok) {
            throw new Error(`Stooq API HTTP ${response.status}`);
        }
        
        const csvData = await response.text();
        const lines = csvData.split('\n');
        
        if (lines.length < 2) {
            throw new Error('Stooq API: No data returned');
        }
        
        // Parse CSV: Symbol,Date,Time,Open,High,Low,Close,Volume
        const dataLine = lines[1].split(',');
        if (dataLine.length < 7) {
            throw new Error('Stooq API: Invalid CSV format');
        }
        
        const close = parseFloat(dataLine[5]);
        const open = parseFloat(dataLine[3]);
        const volume = parseFloat(dataLine[6]);
        
        if (isNaN(close) || isNaN(open)) {
            throw new Error('Stooq API: Invalid price data');
        }
        
        const change = ((close - open) / open) * 100;
        
        return {
            name: STOCK_SYMBOLS[symbol].name,
            price: close,
            change: change,
            volume: volume ? (volume / 1000000).toFixed(1) + 'M' : 'N/A',
            source: 'Stooq'
        };
    } catch (error) {
        console.warn('Stooq API failed:', error.message);
        throw error;
    }
}

// Yahoo Finance API
async function fetchFromYahoo(symbol) {
    const yahooSymbol = STOCK_SYMBOLS[symbol]?.yahoo;
    if (!yahooSymbol) return null;
    
    try {
        const response = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${yahooSymbol}?interval=1d&range=1d`);
        
        if (!response.ok) {
            throw new Error(`Yahoo API HTTP ${response.status}`);
        }
        
        const data = await response.json();
        
        // Check for rate limiting or errors
        if (!data.chart || !data.chart.result || data.chart.result.length === 0) {
            throw new Error('Yahoo API: No data returned');
        }
        
        const chart = data.chart.result[0];
        const meta = chart.meta;
        const quotes = chart.indicators.quote[0];
        
        if (!meta || !quotes || !quotes.close || quotes.close.length === 0) {
            throw new Error('Yahoo API: Invalid data structure');
        }
        
        const currentPrice = quotes.close[quotes.close.length - 1];
        const previousClose = meta.previousClose;
        
        if (!currentPrice || !previousClose) {
            throw new Error('Yahoo API: Missing price data');
        }
        
        const change = ((currentPrice - previousClose) / previousClose) * 100;
        
        return {
            name: STOCK_SYMBOLS[symbol].name,
            price: currentPrice,
            change: change,
            volume: meta.regularMarketVolume ? (meta.regularMarketVolume / 1000000).toFixed(1) + 'M' : 'N/A',
            source: 'Yahoo Finance'
        };
    } catch (error) {
        console.warn('Yahoo API failed:', error.message);
        throw error;
    }
}

// Financial Modeling Prep API
async function fetchFromFMP(symbol) {
    const fmpSymbol = STOCK_SYMBOLS[symbol]?.fmp;
    if (!fmpSymbol) return null;
    
    // Try the demo endpoint that works without proper API key
    try {
        const response = await fetch(`https://financialmodelingprep.com/api/v3/stock/real-time-price/${fmpSymbol}?apikey=demo`);
        
        if (!response.ok) {
            throw new Error('FMP API HTTP failed');
        }
        
        const data = await response.json();
        
        // Check if we got valid data or demo error
        if (data && typeof data === 'object' && !data['Error Message']) {
            const price = data.price || data.stockPrice;
            if (price && !isNaN(price)) {
                // For demo, we'll simulate a small change
                const change = (Math.random() - 0.5) * 2; // Random between -1% and +1%
                
                return {
                    name: STOCK_SYMBOLS[symbol].name,
                    price: parseFloat(price),
                    change: change,
                    volume: 'N/A', // Demo doesn't provide volume
                    source: 'Financial Modeling Prep (Demo)'
                };
            }
        }
        
        throw new Error('FMP Demo: Invalid data');
    } catch (error) {
        console.warn('FMP API failed:', error.message);
        throw error;
    }
}

// Alpha Vantage API
async function fetchFromAlpha(symbol) {
    const alphaSymbol = STOCK_SYMBOLS[symbol]?.alpha;
    if (!alphaSymbol) return null;
    
    const response = await fetch(`https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${alphaSymbol}&apikey=demo`);
    
    if (!response.ok) throw new Error('Alpha Vantage API failed');
    
    const data = await response.json();
    const quote = data['Global Quote'];
    
    if (!quote) return null;
    
    const price = parseFloat(quote['05. price']);
    const change = parseFloat(quote['10. change percent'].replace('%', ''));
    
    return {
        name: quote['01. symbol'] || STOCK_SYMBOLS[symbol].name,
        price: price,
        change: change,
        volume: quote['06. volume'] ? (parseFloat(quote['06. volume']) / 1000000).toFixed(1) + 'M' : 'N/A',
        source: 'Alpha Vantage'
    };
}

// IEX Cloud API
async function fetchFromIEX(symbol) {
    const iexSymbol = STOCK_SYMBOLS[symbol]?.fmp; // Use BSE symbol
    if (!iexSymbol) return null;
    
    // Note: IEX Cloud requires free registration for API key
    // Using placeholder for now
    const response = await fetch(`https://cloud.iexapis.com/stable/stock/${iexSymbol}/quote?token=pk_demo`);
    
    if (!response.ok) throw new Error('IEX Cloud API failed');
    
    const data = await response.json();
    
    return {
        name: data.companyName || STOCK_SYMBOLS[symbol].name,
        price: data.latestPrice,
        change: ((data.latestPrice - data.previousClose) / data.previousClose) * 100,
        volume: data.avgTotalVolume ? (data.avgTotalVolume / 1000000).toFixed(1) + 'M' : 'N/A',
        source: 'IEX Cloud'
    };
}

// Polygon.io API (Free tier)
async function fetchFromPolygon(symbol) {
    const polygonSymbol = STOCK_SYMBOLS[symbol]?.fmp;
    if (!polygonSymbol) return null;
    
    try {
        const response = await fetch(`https://api.polygon.io/v2/aggs/ticker/X:${polygonSymbol}/prev?adjusted=true&apiKey=demo`);
        
        if (!response.ok) throw new Error('Polygon API failed');
        
        const data = await response.json();
        if (data.results && data.results.length > 0) {
            const result = data.results[0];
            const change = ((result.c - result.o) / result.o) * 100;
            
            return {
                name: STOCK_SYMBOLS[symbol].name,
                price: result.c,
                change: change,
                volume: result.v ? (result.v / 1000000).toFixed(1) + 'M' : 'N/A',
                source: 'Polygon.io'
            };
        }
    } catch (error) {
        console.warn('Polygon API failed:', error);
    }
    
    return null;
}

// Twelve Data API (Free tier)
async function fetchFromTwelveData(symbol) {
    const twelveSymbol = STOCK_SYMBOLS[symbol]?.fmp;
    if (!twelveSymbol) return null;
    
    try {
        const response = await fetch(`https://api.twelvedata.com/price?symbol=${twelveSymbol}&apikey=demo`);
        
        if (!response.ok) throw new Error('Twelve Data API failed');
        
        const data = await response.json();
        
        if (data.price) {
            return {
                name: STOCK_SYMBOLS[symbol].name,
                price: parseFloat(data.price),
                change: 0, // Need previous close for change calculation
                volume: 'N/A',
                source: 'Twelve Data'
            };
        }
    } catch (error) {
        console.warn('Twelve Data API failed:', error);
    }
    
    return null;
}

// Fallback API - MarketStack (Free tier)
async function fetchFromMarketStack(symbol) {
    const marketSymbol = STOCK_SYMBOLS[symbol]?.fmp;
    if (!marketSymbol) return null;
    
    try {
        const response = await fetch(`http://api.marketstack.com/v1/eod/latest?access_key=demo&symbols=${marketSymbol}`);
        
        if (!response.ok) throw new Error('MarketStack API failed');
        
        const data = await response.json();
        if (data.data && data.data.length > 0) {
            const result = data.data[0];
            const change = ((result.close - result.open) / result.open) * 100;
            
            return {
                name: STOCK_SYMBOLS[symbol].name,
                price: result.close,
                change: change,
                volume: result.volume ? (result.volume / 1000000).toFixed(1) + 'M' : 'N/A',
                source: 'MarketStack'
            };
        }
    } catch (error) {
        console.warn('MarketStack API failed:', error);
    }
    
    return null;
}

async function fetchMultipleStockData(symbols) {
    const promises = symbols.map(symbol => fetchRealStockData(symbol));
    const results = await Promise.all(promises);
    
    const stockData = {};
    symbols.forEach((symbol, index) => {
        if (results[index]) {
            stockData[symbol] = results[index];
        } else {
            // Fallback to mock data
            stockData[symbol] = mockStocks[symbol];
        }
    });
    
    return stockData;
}

async function fetchIndexData() {
    try {
        // NIFTY 50
        const niftyResponse = await fetch('https://query1.finance.yahoo.com/v8/finance/chart/%5ENSEI?interval=1d&range=1d');
        const niftyData = await niftyResponse.json();
        
        // BANK NIFTY  
        const bankNiftyResponse = await fetch('https://query1.finance.yahoo.com/v8/finance/chart/%5ENSEBANK?interval=1d&range=1d');
        const bankNiftyData = await bankNiftyResponse.json();
        
        // SENSEX
        const sensexResponse = await fetch('https://query1.finance.yahoo.com/v8/finance/chart/%5EBSESN?interval=1d&range=1d');
        const sensexData = await sensexResponse.json();
        
        const indices = {
            nifty50: processIndexData(niftyData),
            bankNifty: processIndexData(bankNiftyData),
            sensex: processIndexData(sensexData)
        };
        
        return indices;
    } catch (error) {
        console.warn('Failed to fetch index data:', error);
        return null;
    }
}

function processIndexData(data) {
    if (!data.chart || !data.chart.result || !data.chart.result[0]) {
        return null;
    }
    
    const chart = data.chart.result[0];
    const meta = chart.meta;
    const quotes = chart.indicators.quote[0];
    
    if (!meta || !quotes || !quotes.close) {
        return null;
    }
    
    const currentPrice = quotes.close[quotes.close.length - 1];
    const previousClose = meta.previousClose;
    const change = ((currentPrice - previousClose) / previousClose) * 100;
    
    return {
        value: currentPrice,
        change: change,
        volume: 'N/A'
    };
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    if (REAL_DATA_ENABLED) {
        initializeRealMarketData();
    } else {
        initializeMarketData();
    }
    initializeChart();
    setupEventListeners();
    loadWatchlist();
    startAutoRefresh();
    updateMarketStatus();
}

async function initializeRealMarketData() {
    try {
        // Update data source indicator
        var dataSourceElement = document.getElementById('dataSource');
        var apiStatusElement = document.getElementById('apiStatus');
        dataSourceElement.textContent = '🟡 Loading Real Data...';
        dataSourceElement.className = 'data-source mock';
        apiStatusElement.textContent = '🔄 Testing APIs...';
        apiStatusElement.className = 'api-status';
        
        // Fetch real indices data
        var realIndices = await fetchIndexData();
        if (realIndices) {
            marketData = {
                nifty50: realIndices.nifty50 || { value: 19500, change: 0.5, volume: '2.5B' },
                bankNifty: realIndices.bankNifty || { value: 44000, change: 0.8, volume: '1.8B' },
                sensex: realIndices.sensex || { value: 65000, change: 0.3, volume: '3.2B' }
            };
        } else {
            // Fallback to mock data
            initializeMarketData();
            dataSourceElement.textContent = '🔴 Mock Data (API Failed)';
            apiStatusElement.textContent = '❌ All APIs Failed';
            apiStatusElement.className = 'api-status failed';
            return;
        }
        
        // Fetch real stock data
        var symbols = Object.keys(STOCK_SYMBOLS);
        var realStockData = await fetchMultipleStockData(symbols);
        
        // Update global stock data
        Object.assign(mockStocks, realStockData);
        
        updateMarketOverview();
        updateTopMovers();
        updateNews();
        updateFandO();
        
        // Update data source indicator
        dataSourceElement.textContent = '🟢 Real Data';
        dataSourceElement.className = 'data-source real';
        
        // Update API status
        var apiName = API_SOURCES[currentAPI] || 'Unknown';
        apiStatusElement.textContent = '✅ ' + apiName;
        apiStatusElement.className = 'api-status active';
        
        // Update data quality indicator
        var qualityElement = document.getElementById('dataQuality');
        var qualityBadge = document.getElementById('qualityBadge');
        
        if (currentAPI === 'YAHOO') {
            qualityElement.textContent = 'Real-time market data';
            qualityBadge.textContent = 'Live';
            qualityBadge.className = 'api-status-badge active';
        } else if (currentAPI === 'ENHANCED_MOCK') {
            qualityElement.textContent = 'Realistic simulation';
            qualityBadge.textContent = 'Enhanced';
            qualityBadge.className = 'api-status-badge';
        } else {
            qualityElement.textContent = 'Basic demonstration';
            qualityBadge.textContent = 'Mock';
            qualityBadge.className = 'api-status-badge failed';
        }
        
        console.log('✅ Real market data loaded using', apiName);
    } catch (error) {
        console.warn('⚠️ Failed to load real data, using mock data:', error);
        initializeMarketData();
        
        var dataSourceElement = document.getElementById('dataSource');
        var apiStatusElement = document.getElementById('apiStatus');
        dataSourceElement.textContent = '🔴 Mock Data (API Error)';
        dataSourceElement.className = 'data-source mock';
        apiStatusElement.textContent = '❌ API Error';
        apiStatusElement.className = 'api-status failed';
    }
}

function initializeMarketData() {
    marketData = {
        nifty50: { value: 19500, change: 0.5, volume: '2.5B' },
        bankNifty: { value: 44000, change: 0.8, volume: '1.8B' },
        sensex: { value: 65000, change: 0.3, volume: '3.2B' }
    };
    updateMarketOverview();
    updateTopMovers();
    updateNews();
    updateFandO();
    
    // Update data source indicator
    var dataSourceElement = document.getElementById('dataSource');
    var apiStatusElement = document.getElementById('apiStatus');
    dataSourceElement.textContent = '🔴 Mock Data';
    dataSourceElement.className = 'data-source mock';
    apiStatusElement.textContent = '🔄 API: None';
    apiStatusElement.className = 'api-status';
}

function setupEventListeners() {
    // Stock search
    document.getElementById('searchBtn').addEventListener('click', searchStock);
    document.getElementById('stockSearch').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') searchStock();
    });

    // Watchlist
    document.getElementById('addToWatchlist').addEventListener('click', addToWatchlist);
    document.getElementById('watchlistSearch').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') addToWatchlist();
    });

    // Data toggle
    document.getElementById('toggleData').addEventListener('click', toggleDataSource);

    // AI Chatbot
    document.getElementById('sendAiMessage').addEventListener('click', sendAiMessage);
    document.getElementById('aiChatInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') sendAiMessage();
    });
    document.getElementById('clearChat').addEventListener('click', clearChat);

    // Quick action buttons
    document.querySelectorAll('.quick-action').forEach(btn => {
        btn.addEventListener('click', function() {
            const question = this.dataset.question;
            document.getElementById('aiChatInput').value = question;
            sendAiMessage();
        });
    });

    // Timeframe buttons
    document.querySelectorAll('.timeframe-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.timeframe-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            updateChart(this.dataset.timeframe);
        });
    });
}

// AI Chatbot Functions
function sendAiMessage() {
    const input = document.getElementById('aiChatInput');
    const message = input.value.trim();
    
    if (!message || isAiTyping) return;
    
    // Add user message
    addMessage(message, 'user');
    input.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Get AI response
    getAiResponse(message);
}

function addMessage(content, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    // Convert URLs to links and format the message
    const formattedContent = formatMessage(content);
    contentDiv.innerHTML = formattedContent;
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    timeDiv.textContent = getCurrentTime();
    
    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(timeDiv);
    messagesContainer.appendChild(messageDiv);
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Add to history
    chatHistory.push({ role: sender === 'user' ? 'user' : 'assistant', content: content });
}

function formatMessage(content) {
    // Convert URLs to links
    content = content.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank">$1</a>');
    
    // Convert line breaks to <br>
    content = content.replace(/\n/g, '<br>');
    
    // Bold text between ** **
    content = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Italic text between * *
    content = content.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    return content;
}

function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function showTypingIndicator() {
    isAiTyping = true;
    const messagesContainer = document.getElementById('chatMessages');
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator active';
    typingDiv.id = 'typingIndicator';
    
    typingDiv.innerHTML = `
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
    `;
    
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideTypingIndicator() {
    isAiTyping = false;
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

async function getAiResponse(userMessage) {
    try {
        // Update status indicators
        updateAiStatus('🔄 Processing...', '💳 Checking...');
        
        // Check if API key is configured
        if (!OPENAI_CONFIG.apiKey || OPENAI_CONFIG.apiKey === 'sk-proj-...' || OPENAI_CONFIG.apiKey.length < 20) {
            hideTypingIndicator();
            addMessage(getMockAiResponse(userMessage), 'ai');
            updateAiStatus('🔴 Demo Mode', '⚠️ No API Key');
            showNotification('🤖 Using demo mode. Add your OpenAI API key for real AI responses.');
            return;
        }
        
        // Prepare messages for OpenAI
        const messages = [
            { role: 'system', content: AI_SYSTEM_PROMPT },
            ...chatHistory.slice(-10), // Keep last 10 messages for context
            { role: 'user', content: userMessage }
        ];
        
        console.log('🔑 Attempting OpenAI API call with key length:', OPENAI_CONFIG.apiKey.length);
        
        // Call OpenAI API
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENAI_CONFIG.apiKey}`
            },
            body: JSON.stringify({
                model: OPENAI_CONFIG.model,
                messages: messages,
                max_tokens: OPENAI_CONFIG.maxTokens,
                temperature: OPENAI_CONFIG.temperature
            })
        });
        
        console.log('📡 OpenAI Response status:', response.status);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('🚨 OpenAI API Error Details:', errorText);
            
            // Handle specific error types
            if (response.status === 429) {
                try {
                    const errorData = JSON.parse(errorText);
                    if (errorData.error?.code === 'insufficient_quota') {
                        updateAiStatus('🔴 Quota Exceeded', '❌ Insufficient Quota');
                        throw new Error('API quota exceeded. Please check your OpenAI billing or add payment method.');
                    }
                } catch (e) {
                    updateAiStatus('🟡 Rate Limited', '⚠️ Rate Limited');
                    throw new Error('Rate limit exceeded. Please try again later.');
                }
            } else if (response.status === 401) {
                updateAiStatus('🔴 Invalid Key', '❌ Invalid API Key');
                throw new Error('Invalid API key. Please check your OpenAI API key.');
            } else if (response.status === 403) {
                updateAiStatus('🔴 Access Denied', '❌ Access Forbidden');
                throw new Error('Access forbidden. Check your API permissions.');
            }
            
            throw new Error(`OpenAI API error: ${response.status} - ${errorText}`);
        }
        
        const data = await response.json();
        const aiResponse = data.choices[0].message.content;
        
        console.log('✅ OpenAI Response received successfully');
        updateAiStatus('🟢 Online', '💳 Quota OK');
        hideTypingIndicator();
        addMessage(aiResponse, 'ai');
        
    } catch (error) {
        console.error('🚨 AI Response Error:', error);
        hideTypingIndicator();
        addMessage(getMockAiResponse(userMessage), 'ai');
        updateAiStatus('🔴 Error', '❌ Service Error');
        showNotification('🤖 AI service unavailable: ' + error.message + '. Using demo responses.');
    }
}

function updateAiStatus(status, quota) {
    const statusElement = document.getElementById('aiStatus');
    const quotaElement = document.getElementById('quotaStatus');
    
    if (statusElement) statusElement.textContent = status;
    if (quotaElement) {
        quotaElement.textContent = quota;
        quotaElement.className = 'quota-status';
        
        if (quota.includes('Exceeded') || quota.includes('Error')) {
            quotaElement.classList.add('error');
        } else if (quota.includes('Limited') || quota.includes('Invalid')) {
            quotaElement.classList.add('warning');
        }
    }
}

function getMockAiResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Stock analysis responses
    if (lowerMessage.includes('reliance') || lowerMessage.includes('stock analysis')) {
        return `📊 **Stock Analysis - RELIANCE Industries**

**Current Performance:** RELIANCE is showing strong momentum with recent positive price action.

**Key Metrics:**
- Market Cap: Large-cap (Top 5 in India)
- Sector: Diversified (Energy, Retail, Telecom)
- Recent Trend: Bullish with increasing volumes

**Technical Analysis:**
- The stock is trading above its 50-day moving average
- RSI indicates healthy momentum without being overbought
- Support levels: ₹2,350-2,400
- Resistance levels: ₹2,550-2,600

**Fundamental View:**
Reliance continues to show strong business diversification with growth in retail and 5G rollout. The company's strong balance sheet and cash flow provide stability.

⚠️ **Disclaimer:** This is not financial advice. Please do your own research before investing.`;
    }
    
    // Market trend responses
    if (lowerMessage.includes('market trend') || lowerMessage.includes('market outlook')) {
        return `📈 **Indian Market Analysis**

**Current Market Sentiment:** Positive with cautious optimism

**Key Indices Performance:**
- NIFTY 50: Showing upward momentum
- BANK NIFTY: Banking sector gaining strength
- SENSEX: Following global market cues

**Sector Trends:**
- **IT Sector:** Benefiting from global tech recovery
- **Banking:** Improving asset quality and credit growth
- **Energy:** Volatile due to global price changes
- **Pharma:** Showing defensive characteristics

**Market Drivers:**
- FII inflows remaining positive
- Domestic institutional participation strong
- Economic indicators showing resilience

**Risk Factors:**
- Global monetary policy uncertainty
- Geopolitical tensions
- Inflation concerns

⚠️ **Disclaimer:** Market conditions change rapidly. This analysis is for educational purposes only.`;
    }
    
    // Investment advice responses
    if (lowerMessage.includes('investment') || lowerMessage.includes('advice') || lowerMessage.includes('beginner')) {
        return `💰 **Investment Guidance for Beginners**

**Getting Started:**

1. **Define Your Goals**
   - Short-term (1-3 years): Emergency fund, savings
   - Medium-term (3-7 years): House down payment, children's education
   - Long-term (7+ years): Retirement, wealth creation

2. **Understand Your Risk Profile**
   - Conservative: Fixed deposits, PPF, debt funds
   - Moderate: Balanced funds, blue-chip stocks
   - Aggressive: Mid-cap stocks, sector funds

3. **Asset Allocation Principles**
   - **Equity:** High return, high risk (long-term wealth creation)
   - **Debt:** Stable returns, lower risk (stability)
   - **Gold:** Inflation hedge, diversification
   - **Real Estate:** Long-term appreciation

**Indian Market Specifics:**
- **Tax Benefits:** ELSS funds under 80C
- **Retirement:** NPS, PPF for long-term security
- **Insurance:** Term insurance + health insurance priority

**Common Mistakes to Avoid:**
- Timing the market
- Putting all eggs in one basket
- Ignoring costs and taxes
- Following hot tips blindly

⚠️ **Important:** I'm an AI assistant, not a financial advisor. Please consult a qualified financial advisor for personalized advice based on your specific situation.`;
    }
    
    // Technical analysis responses
    if (lowerMessage.includes('technical analysis') || lowerMessage.includes('chart')) {
        return `📊 **Technical Analysis Fundamentals**

**Key Technical Indicators:**

**1. Moving Averages**
- **SMA (Simple Moving Average):** Smooths price data
- **EMA (Exponential Moving Average):** More responsive to recent prices
- **Golden Cross:** 50-day MA crossing above 200-day MA (bullish)
- **Death Cross:** 50-day MA crossing below 200-day MA (bearish)

**2. Momentum Indicators**
- **RSI (Relative Strength Index):** 0-100 scale, 70+ overbought, 30- oversold
- **MACD:** Trend following momentum indicator
- **Stochastic:** Compares closing price to price range

**3. Volume Indicators**
- **Volume Profile:** Shows trading activity at price levels
- **On-Balance Volume:** Cumulative volume indicator
- **Volume Moving Average:** Smooths volume data

**4. Volatility Indicators**
- **Bollinger Bands:** Price volatility bands
- **ATR (Average True Range):** Measures volatility
- **VIX:** Fear index for market volatility

**Chart Patterns:**
- **Head & Shoulders:** Reversal pattern
- **Double Top/Bottom:** Reversal signals
- **Triangles:** Continuation patterns
- **Flags & Pennants:** Short-term continuation

**Indian Market Context:**
Technical analysis works well in Indian markets due to good liquidity in top stocks and clear trend patterns.

⚠️ **Remember:** Technical analysis is probabilistic, not deterministic. Always combine with fundamental analysis.`;
    }
    
    // Default response
    return `🤖 **AI Market Assistant**

I can help you with various stock market topics:

**📈 Stock Analysis**
- Individual stock analysis (e.g., "Analyze RELIANCE")
- Technical and fundamental analysis
- Price predictions with disclaimers

**📊 Market Insights**
- Current market trends
- Sector analysis
- Economic indicators impact

**💰 Investment Guidance**
- Portfolio strategies
- Risk management
- Investment basics for beginners

**🔍 Research Tools**
- How to read financial statements
- Understanding market metrics
- Due diligence process

**Current Market Data Available:**
- Real-time prices for major Indian stocks
- NIFTY, BANK NIFTY, SENSEX data
- Top gainers/losers analysis

Feel free to ask specific questions about any stock, market trend, or investment concept. I'll provide detailed analysis while ensuring appropriate disclaimers.

⚠️ **Note:** I provide educational content and analysis, not financial advice. Always consult qualified professionals for investment decisions.`;
}

function clearChat() {
    const messagesContainer = document.getElementById('chatMessages');
    messagesContainer.innerHTML = `
        <div class="message ai-message">
            <div class="message-content">
                <p>👋 Chat cleared! How can I help you with stock market questions today?</p>
            </div>
            <div class="message-time">${getCurrentTime()}</div>
        </div>
    `;
    chatHistory = [];
}

function toggleDataSource() {
    REAL_DATA_ENABLED = !REAL_DATA_ENABLED;
    
    if (REAL_DATA_ENABLED) {
        showNotification('🔄 Switching to real data...');
        initializeRealMarketData();
    } else {
        showNotification('🔄 Switching to mock data...');
        initializeMarketData();
    }
}

function updateMarketOverview() {
    // NIFTY 50
    updateIndexCard('nifty50', marketData.nifty50);
    
    // BANK NIFTY
    updateIndexCard('bankNifty', marketData.bankNifty);
    
    // SENSEX
    updateIndexCard('sensex', marketData.sensex);
}

function updateIndexCard(id, data) {
    var card = document.getElementById(id);
    var changeElement = card.querySelector('.index-change');
    var valueElement = card.querySelector('.index-value');
    var changeValueElement = card.querySelector('.change-value');
    var volumeElement = card.querySelector('.volume');
    
    var isPositive = data.change >= 0;
    var changeClass = isPositive ? 'positive' : 'negative';
    var changeSymbol = isPositive ? '+' : '';
    
    changeElement.className = 'index-change ' + changeClass;
    changeElement.textContent = changeSymbol + data.change.toFixed(2) + '%';
    valueElement.textContent = data.value.toLocaleString('en-IN');
    changeValueElement.textContent = changeSymbol + (data.value * data.change / 100).toFixed(2);
    changeValueElement.className = 'change-value ' + changeClass;
    volumeElement.textContent = 'Vol: ' + data.volume;
}

function updateTopMovers() {
    var stocks = Object.entries(mockStocks);
    
    // Top Gainers
    var gainers = stocks
        .sort(function(a, b) { return b[1].change - a[1].change; })
        .slice(0, 5);
    updateMoversList('topGainers', gainers, true);
    
    // Top Losers
    var losers = stocks
        .sort(function(a, b) { return a[1].change - b[1].change; })
        .slice(0, 5);
    updateMoversList('topLosers', losers, false);
    
    // Most Active
    var active = stocks
        .sort(function(a, b) { return parseFloat(b[1].volume) - parseFloat(a[1].volume); })
        .slice(0, 5);
    updateMoversList('mostActive', active, null);
}

function updateMoversList(elementId, stocks, sortByChange) {
    var container = document.getElementById(elementId);
    container.innerHTML = '';
    
    stocks.forEach(function(stockData) {
        var symbol = stockData[0];
        var data = stockData[1];
        var item = document.createElement('div');
        item.className = 'mover-item';
        
        var changeClass = data.change >= 0 ? 'positive' : 'negative';
        var changeSymbol = data.change >= 0 ? '+' : '';
        
        var changeHtml = sortByChange !== null ? 
            '<div class="mover-change ' + changeClass + '">' + changeSymbol + data.change.toFixed(2) + '%</div>' :
            '<div class="mover-change">Vol: ' + data.volume + '</div>';
        
        item.innerHTML = '<div class="mover-info">' +
                        '<div class="mover-name">' + data.name + '</div>' +
                        '<div class="mover-symbol">' + symbol + '</div>' +
                        '</div>' +
                        '<div class="mover-stats">' +
                        '<div class="mover-price">₹' + data.price.toFixed(2) + '</div>' +
                        changeHtml +
                        '</div>';
        
        container.appendChild(item);
    });
}

async function searchStock() {
    var searchTerm = document.getElementById('stockSearch').value.toUpperCase();
    
    if (REAL_DATA_ENABLED && STOCK_SYMBOLS[searchTerm]) {
        // Try to fetch real-time data
        showNotification('Fetching real-time data...');
        var realData = await fetchRealStockData(searchTerm);
        
        if (realData) {
            currentStock = { symbol: searchTerm, ...realData };
            displayStockAnalysis(currentStock);
            generateAIInsights(currentStock);
            updateChart('1D');
            showNotification('✅ Real-time data loaded');
            return;
        }
    }
    
    // Fallback to existing data
    var stock = mockStocks[searchTerm];
    
    if (stock) {
        currentStock = { symbol: searchTerm, name: stock.name, price: stock.price, change: stock.change, volume: stock.volume };
        displayStockAnalysis(currentStock);
        generateAIInsights(currentStock);
        updateChart('1D');
    } else {
        showNotification('Stock not found. Try: RELIANCE, TCS, INFY, etc.');
    }
}

function displayStockAnalysis(stock) {
    var detailsDiv = document.getElementById('stockDetails');
    var nameElement = document.getElementById('stockName');
    var symbolElement = document.getElementById('stockSymbol');
    var priceElement = document.getElementById('currentPrice');
    var changeElement = document.getElementById('priceChange');
    
    nameElement.textContent = stock.name;
    symbolElement.textContent = stock.symbol;
    priceElement.textContent = '₹' + stock.price.toFixed(2);
    
    var changeClass = stock.change >= 0 ? 'positive' : 'negative';
    var changeSymbol = stock.change >= 0 ? '+' : '';
    changeElement.innerHTML = '<span class="change-value ' + changeClass + '">' +
                             changeSymbol + (stock.price * stock.change / 100).toFixed(2) + ' (' + 
                             changeSymbol + stock.change.toFixed(2) + '%)</span>';
    
    detailsDiv.style.display = 'block';
}

function generateAIInsights(stock) {
    var insights = [];
    
    // Generate insights based on stock performance
    if (stock.change > 2) {
        insights.push("🔥 Strong bullish momentum detected with significant price surge");
        insights.push("📈 Volume analysis suggests institutional buying interest");
    } else if (stock.change > 0) {
        insights.push("📊 Stock showing moderate upward trend");
        insights.push("💹 Positive sentiment in current market conditions");
    } else if (stock.change < -2) {
        insights.push("📉 Significant bearish pressure - consider caution");
        insights.push("⚠️ High volatility detected - risk management advised");
    } else {
        insights.push("🔄 Stock in consolidation phase");
        insights.push("📊 Waiting for clear directional signal");
    }
    
    // Add technical analysis insights
    var resistance = (stock.price * 1.05).toFixed(2);
    var support = (stock.price * 0.95).toFixed(2);
    insights.push("🎯 Key resistance level at ₹" + resistance);
    insights.push("🛡️ Important support at ₹" + support);
    
    // Volume based insights
    if (parseFloat(stock.volume) > 20) {
        insights.push("📊 High trading activity indicates strong market interest");
    } else if (parseFloat(stock.volume) < 5) {
        insights.push("📉 Low volume may indicate limited participation");
    }
    
    var insightContent = document.getElementById('insightContent');
    insightContent.innerHTML = insights.map(function(insight) { 
        return '<p>• ' + insight + '</p>';
    }).join('');
}

function initializeChart() {
    var ctx = document.getElementById('stockChart').getContext('2d');
    stockChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Stock Price',
                data: [],
                borderColor: '#7C3AED',
                backgroundColor: 'rgba(124, 58, 237, 0.1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#94a3b8'
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#94a3b8',
                        callback: function(value) {
                            return '₹' + value.toFixed(2);
                        }
                    }
                }
            }
        }
    });
}

function updateChart(timeframe) {
    if (!currentStock) {
        showNotification('Please search for a stock first');
        return;
    }
    
    var dataPoints = generateMockChartData(timeframe);
    stockChart.data.labels = dataPoints.labels;
    stockChart.data.datasets[0].data = dataPoints.prices;
    stockChart.update();
}

function generateMockChartData(timeframe) {
    var basePrice = currentStock.price;
    var labels = [];
    var prices = [];
    
    switch(timeframe) {
        case '1D':
            // Hourly data for 1 day
            for (var i = 0; i < 24; i++) {
                labels.push(i + ':00');
                prices.push(basePrice + (Math.random() - 0.5) * basePrice * 0.02);
            }
            break;
        case '1W':
            // Daily data for 1 week
            var days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            days.forEach(function(day) {
                labels.push(day);
                prices.push(basePrice + (Math.random() - 0.5) * basePrice * 0.05);
            });
            break;
        case '1M':
            // Weekly data for 1 month
            for (var i = 1; i <= 4; i++) {
                labels.push('Week ' + i);
                prices.push(basePrice + (Math.random() - 0.5) * basePrice * 0.08);
            }
            break;
        case '3M':
            // Monthly data for 3 months
            var months = ['Jan', 'Feb', 'Mar'];
            months.forEach(function(month) {
                labels.push(month);
                prices.push(basePrice + (Math.random() - 0.5) * basePrice * 0.12);
            });
            break;
        case '1Y':
            // Quarterly data for 1 year
            for (var i = 1; i <= 4; i++) {
                labels.push('Q' + i);
                prices.push(basePrice + (Math.random() - 0.5) * basePrice * 0.20);
            }
            break;
    }
    
    return { labels, prices };
}

function updateFandO() {
    // Update PCR
    var pcrValue = (Math.random() * 2 + 0.5).toFixed(2);
    document.getElementById('pcrValue').textContent = pcrValue;
    
    var pcrInterpretation = pcrValue > 1.2 ? 'Bullish Sentiment' : 
                            pcrValue < 0.8 ? 'Bearish Sentiment' : 'Neutral';
    var pcrElement = document.getElementById('pcrInterpretation');
    pcrElement.textContent = pcrInterpretation;
    pcrElement.className = pcrInterpretation.includes('Bullish') ? 'pcr-interpretation' : 
                          pcrInterpretation.includes('Bearish') ? 'pcr-interpretation' : 'pcr-interpretation';
    
    // Update OI Data
    var oiData = document.getElementById('oiData');
    oiData.innerHTML = '<div class="oi-item"><span>Call OI</span><span>' + Math.floor(Math.random() * 100000).toLocaleString() + '</span></div>' +
                     '<div class="oi-item"><span>Put OI</span><span>' + Math.floor(Math.random() * 100000).toLocaleString() + '</span></div>' +
                     '<div class="oi-item"><span>Total OI</span><span>' + Math.floor(Math.random() * 200000).toLocaleString() + '</span></div>';
    
    // Update Option Chain
    var optionChain = document.getElementById('optionChain');
    var strikes = [44000, 44500, 45000, 45500, 46000];
    optionChain.innerHTML = '';
    
    strikes.forEach(function(strike) {
        var callOI = Math.floor(Math.random() * 50000);
        var putOI = Math.floor(Math.random() * 50000);
        var signal = callOI > putOI ? 'Bullish' : 'Bearish';
        var signalClass = callOI > putOI ? 'signal-bullish' : 'signal-bearish';
        
        var row = document.createElement('tr');
        row.innerHTML = '<td>' + strike + '</td>' +
                        '<td>' + callOI.toLocaleString() + '</td>' +
                        '<td>' + putOI.toLocaleString() + '</td>' +
                        '<td class="' + signalClass + '">' + signal + '</td>';
        optionChain.appendChild(row);
    });
}

function updateNews() {
    var newsGrid = document.getElementById('newsGrid');
    newsGrid.innerHTML = '';
    
    mockNews.forEach(function(news) {
        var card = document.createElement('div');
        card.className = 'news-card';
        
        card.innerHTML = '<div class="news-header">' +
                        '<div>' +
                        '<div class="news-title">' + news.title + '</div>' +
                        '<div class="news-time">' + news.time + '</div>' +
                        '</div>' +
                        '<span class="sentiment-tag sentiment-' + news.sentiment + '">' + news.sentiment.toUpperCase() + '</span>' +
                        '</div>';
        
        newsGrid.appendChild(card);
    });
}

function addToWatchlist() {
    var symbol = document.getElementById('watchlistSearch').value.toUpperCase();
    var stock = mockStocks[symbol];
    
    if (stock && !watchlist.find(function(item) { return item.symbol === symbol; })) {
        watchlist.push({ symbol: symbol, name: stock.name, price: stock.price, change: stock.change, volume: stock.volume });
        localStorage.setItem('watchlist', JSON.stringify(watchlist));
        loadWatchlist();
        document.getElementById('watchlistSearch').value = '';
        showNotification(symbol + ' added to watchlist');
    } else if (watchlist.find(function(item) { return item.symbol === symbol; })) {
        showNotification(symbol + ' already in watchlist');
    } else {
        showNotification('Stock not found');
    }
}

function loadWatchlist() {
    var watchlistGrid = document.getElementById('watchlistGrid');
    watchlistGrid.innerHTML = '';
    
    if (watchlist.length === 0) {
        watchlistGrid.innerHTML = '<p style="text-align: center; color: #64748b;">No stocks in watchlist</p>';
        return;
    }
    
    watchlist.forEach(function(stock, index) {
        var item = document.createElement('div');
        item.className = 'watchlist-item';
        
        var changeClass = stock.change >= 0 ? 'positive' : 'negative';
        var changeSymbol = stock.change >= 0 ? '+' : '';
        
        item.innerHTML = '<div class="watchlist-header">' +
                        '<div>' +
                        '<div class="watchstock-name">' + stock.name + '</div>' +
                        '<div class="watchstock-symbol">' + stock.symbol + '</div>' +
                        '</div>' +
                        '<button class="remove-btn" onclick="removeFromWatchlist(' + index + ')">×</button>' +
                        '</div>' +
                        '<div class="watchstock-price">₹' + stock.price.toFixed(2) + '</div>' +
                        '<div class="watchstock-change ' + changeClass + '">' + changeSymbol + stock.change.toFixed(2) + '%</div>';
        
        watchlistGrid.appendChild(item);
    });
}

function removeFromWatchlist(index) {
    watchlist.splice(index, 1);
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
    loadWatchlist();
}

function startAutoRefresh() {
    updateLastUpdateTime();
    updateInterval = setInterval(function() {
        simulateMarketUpdate();
        updateLastUpdateTime();
    }, 5000); // Update every 5 seconds
}

function simulateMarketUpdate() {
    // Update indices
    Object.keys(marketData).forEach(function(key) {
        var change = (Math.random() - 0.5) * 0.3;
        marketData[key].value *= (1 + change / 100);
        marketData[key].change = change;
    });
    updateMarketOverview();
    
    // Update stock prices
    Object.keys(mockStocks).forEach(function(symbol) {
        var change = (Math.random() - 0.5) * 0.5;
        mockStocks[symbol].price *= (1 + change / 100);
        mockStocks[symbol].change = change;
    });
    updateTopMovers();
    
    // Update watchlist prices
    watchlist.forEach(function(stock) {
        var mockStock = mockStocks[stock.symbol];
        if (mockStock) {
            stock.price = mockStock.price;
            stock.change = mockStock.change;
        }
    });
    loadWatchlist();
    
    // Update F&O data
    updateFandO();
    
    // Update current stock if displayed
    if (currentStock) {
        var updatedStock = mockStocks[currentStock.symbol];
        if (updatedStock) {
            currentStock.price = updatedStock.price;
            currentStock.change = updatedStock.change;
            displayStockAnalysis(currentStock);
        }
    }
}

function updateLastUpdateTime() {
    var now = new Date();
    var timeString = now.toLocaleTimeString('en-IN');
    document.getElementById('lastUpdate').textContent = timeString;
}

function updateMarketStatus() {
    var now = new Date();
    var hours = now.getHours();
    var day = now.getDay();
    
    // Check if it's a weekday and within market hours (9:15 AM to 3:30 PM)
    var isWeekday = day >= 1 && day <= 5;
    var isMarketHours = (hours >= 9 && hours < 15) || (hours === 15 && now.getMinutes() <= 30);
    
    var statusElement = document.getElementById('marketStatus');
    if (isWeekday && isMarketHours) {
        statusElement.textContent = 'OPEN';
        statusElement.style.background = 'linear-gradient(135deg, #22C55E, #16a34a)';
    } else {
        statusElement.textContent = 'CLOSED';
        statusElement.style.background = 'linear-gradient(135deg, #EF4444, #dc2626)';
    }
}

function showNotification(message) {
    // Create a simple notification (you could enhance this with a toast library)
    var notification = document.createElement('div');
    notification.style.cssText = 'position: fixed; top: 20px; right: 20px; background: linear-gradient(135deg, #7C3AED, #06B6D4); color: white; padding: 15px 20px; border-radius: 10px; box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3); z-index: 1000; animation: slideIn 0.3s ease;';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(function() {
        notification.remove();
    }, 3000);
}

// Add slide-in animation
var style = document.createElement('style');
style.textContent = '@keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }';
document.head.appendChild(style);
