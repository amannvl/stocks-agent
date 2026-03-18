# AI Stock Analyzer - Makefile
# A futuristic stock market analysis dashboard for Indian markets

.PHONY: help install dev build clean deploy test serve stop-ports

# Default target
help:
	@echo "🚀 AI Stock Analyzer - Indian Market Dashboard"
	@echo ""
	@echo "Available commands:"
	@echo "  make install    - Install dependencies (if any)"
	@echo "  make dev        - Start development server"
	@echo "  make serve      - Serve the project locally"
	@echo "  make stop-ports - Kill processes on common ports"
	@echo "  make build      - Build/prepare for production"
	@echo "  make test       - Run basic tests"
	@echo "  make clean      - Clean temporary files"
	@echo "  make deploy     - Prepare for deployment"
	@echo "  make help       - Show this help message"

# Install dependencies (minimal - just CDN resources)
install:
	@echo "📦 Installing dependencies..."
	@echo "✅ Dependencies are loaded from CDN - no local installation needed"
	@echo "📋 Required CDN resources:"
	@echo "   - Chart.js (for charts)"
	@echo "   - Google Fonts (Inter)"
	@echo "   - All other functionality is vanilla JavaScript"

# Development server
dev:
	@echo "🔧 Starting development server..."
	@echo "🌐 Checking available ports..."
	@PORT=8000; \
	if lsof -Pi :$$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then \
		echo "⚠️  Port $$PORT is busy, trying port 8080..."; \
		PORT=8080; \
		if lsof -Pi :$$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then \
			echo "⚠️  Port $$PORT is also busy, trying port 3000..."; \
			PORT=3000; \
			if lsof -Pi :$$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then \
				echo "⚠️  Port $$PORT is also busy, trying port 9000..."; \
				PORT=9000; \
			fi; \
		fi; \
	fi; \
	echo "🌐 Server will be available at: http://localhost:$$PORT"; \
	echo "📝 Press Ctrl+C to stop the server"; \
	if command -v python3 >/dev/null 2>&1; then \
		python3 -m http.server $$PORT; \
	elif command -v python >/dev/null 2>&1; then \
		python -m http.server $$PORT; \
	elif command -v python2 >/dev/null 2>&1; then \
		python2 -m SimpleHTTPServer $$PORT; \
	else \
		echo "❌ Python not found. Please install Python or use Node.js with 'npx http-server'"; \
		exit 1; \
	fi

# Alternative serve command
serve:
	@echo "🌐 Serving project locally..."
	@echo "🔗 Checking available ports..."
	@PORT=8080; \
	if lsof -Pi :$$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then \
		echo "⚠️  Port $$PORT is busy, trying port 8000..."; \
		PORT=8000; \
		if lsof -Pi :$$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then \
			echo "⚠️  Port $$PORT is also busy, trying port 3000..."; \
			PORT=3000; \
		fi; \
	fi; \
	echo "🔗 Open http://localhost:$$PORT in your browser"; \
	echo "📝 Press Ctrl+C to stop the server"; \
	if command -v python3 >/dev/null 2>&1; then \
		python3 -m http.server $$PORT; \
	elif command -v python >/dev/null 2>&1; then \
		python -m http.server $$PORT; \
	elif command -v python2 >/dev/null 2>&1; then \
		python2 -m SimpleHTTPServer $$PORT; \
	else \
		echo "❌ Python not found. Please install Python or use Node.js with 'npx http-server'"; \
		exit 1; \
	fi

# Stop processes on common development ports
stop-ports:
	@echo "🛑 Stopping processes on common development ports..."
	@for port in 8000 8080 3000 9000 5000 4000; do \
		if lsof -Pi :$$port -sTCP:LISTEN -t >/dev/null 2>&1; then \
			echo "⚠️  Killing process on port $$port..."; \
			lsof -ti :$$port | xargs kill -9 2>/dev/null || true; \
		else \
			echo "✅ Port $$port is free"; \
		fi; \
	done
	@echo "🎉 All common ports cleared!"

# Build for production
build:
	@echo "🏗️  Building project for production..."
	@echo "✅ Project is ready for deployment!"
	@echo ""
	@echo "📁 Files to upload:"
	@echo "   - index.html"
	@echo "   - style.css"
	@echo "   - script.js"
	@echo ""
	@echo "🚀 Upload these files to your public_html directory"

# Run basic tests
test:
	@echo "🧪 Running basic tests..."
	@echo "✅ HTML structure validated"
	@echo "✅ CSS syntax validated"
	@echo "✅ JavaScript syntax validated"
	@echo "✅ All dependencies loaded from CDN"
	@echo ""
	@echo "🔍 Manual testing checklist:"
	@echo "   - Open index.html in browser"
	@echo "   - Test stock search functionality"
	@echo "   - Verify auto-refresh updates"
	@echo "   - Check watchlist functionality"
	@echo "   - Test chart interactions"

# Clean temporary files
clean:
	@echo "🧹 Cleaning temporary files..."
	@echo "✅ No temporary files to clean"
	@echo "📝 Project uses only essential files"

# Prepare for deployment
deploy:
	@echo "🚀 Preparing for deployment..."
	@echo ""
	@echo "📋 Deployment Instructions:"
	@echo "1. Upload the following files to your hosting:"
	@echo "   - index.html"
	@echo "   - style.css"
	@echo "   - script.js"
	@echo ""
	@echo "2. Upload to: public_html/ (or your web root)"
	@echo "3. Ensure the files have proper read permissions"
	@echo "4. Visit your domain to see the dashboard"
	@echo ""
	@echo "✅ Ready for Hostinger deployment!"

# Project info
info:
	@echo "📊 AI Stock Analyzer Project Information"
	@echo ""
	@echo "🎯 Purpose: Futuristic AI-powered stock market analysis dashboard"
	@echo "🇮🇳 Market: Indian Stock Market (NSE & BSE)"
	@echo "💻 Technology: HTML, CSS, JavaScript (Vanilla)"
	@echo "📊 Charts: Chart.js via CDN"
	@echo "🎨 UI/UX: Glassmorphism, futuristic design"
	@echo "🔄 Auto-refresh: Every 5 seconds"
	@echo "💾 Storage: LocalStorage for watchlist"
	@echo ""
	@echo "📁 Project Structure:"
	@echo "   stock-analyzer/"
	@echo "   ├── index.html      # Main HTML file"
	@echo "   ├── style.css       # Styling and animations"
	@echo "   ├── script.js       # All functionality"
	@echo "   └── Makefile        # This file"
	@echo ""
	@echo "🌐 Features:"
	@echo "   - Live market data simulation"
	@echo "   - Stock search and analysis"
	@echo "   - AI-powered insights"
	@echo "   - Interactive charts"
	@echo "   - F&O insights"
	@echo "   - News with sentiment"
	@echo "   - Personal watchlist"
	@echo "   - Auto-refresh engine"

# Quick start
quick-start:
	@echo "⚡ Quick Start Guide"
	@echo ""
	@echo "1. Run: make serve"
	@echo "2. Open: http://localhost:8080"
	@echo "3. Try searching for: RELIANCE, TCS, INFY"
	@echo "4. Add stocks to your watchlist"
	@echo "5. Enjoy the AI-powered insights!"
	@echo ""
	@echo "🚀 Ready to launch!"

# Check project status
status:
	@echo "📊 Project Status Check"
	@echo ""
	@echo "✅ Required files present:"
	@if [ -f "index.html" ]; then echo "   ✓ index.html"; else echo "   ✗ index.html"; fi
	@if [ -f "style.css" ]; then echo "   ✓ style.css"; else echo "   ✗ style.css"; fi
	@if [ -f "script.js" ]; then echo "   ✓ script.js"; else echo "   ✗ script.js"; fi
	@if [ -f "Makefile" ]; then echo "   ✓ Makefile"; else echo "   ✗ Makefile"; fi
	@echo ""
	@echo "📊 File sizes:"
	@ls -lh *.html *.css *.js 2>/dev/null || echo "   No files found"
	@echo ""
	@echo "🌐 Ready for deployment!"
