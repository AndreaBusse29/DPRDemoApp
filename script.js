class DevicePixelRatioDemo {
    constructor() {
        this.dpr = window.devicePixelRatio || 1;
        this.init();
        this.setupEventListeners();
        this.setupCanvas();
        this.updateImageInfo();
    }

    init() {
        this.updateDeviceInfo();
        this.setupMediaQueryListeners();
    }

    updateDeviceInfo() {
        document.getElementById('dpr-value').textContent = this.dpr.toFixed(2);
        
        const screenRes = `${screen.width} × ${screen.height}`;
        document.getElementById('screen-resolution').textContent = screenRes;
        
        const viewportSize = `${window.innerWidth} × ${window.innerHeight}`;
        document.getElementById('viewport-size').textContent = viewportSize;
        
        document.getElementById('density-class').textContent = this.getDensityClass(this.dpr);
    }

    getDensityClass(dpr) {
        if (dpr <= 0.75) return 'LDPI (Low)';
        if (dpr <= 1) return 'MDPI (Medium)';
        if (dpr <= 1.5) return 'HDPI (High)';
        if (dpr <= 2) return 'XHDPI (Extra High)';
        if (dpr <= 3) return 'XXHDPI (Extra Extra High)';
        return 'XXXHDPI (Ultra High)';
    }

    setupMediaQueryListeners() {
        const mediaQueries = [
            '(-webkit-device-pixel-ratio: 0.75)',
            '(-webkit-device-pixel-ratio: 1)',
            '(-webkit-device-pixel-ratio: 1.5)',
            '(-webkit-device-pixel-ratio: 2)',
            '(-webkit-device-pixel-ratio: 3)',
            '(-webkit-device-pixel-ratio: 4)'
        ];

        mediaQueries.forEach(query => {
            const mql = window.matchMedia(query);
            mql.addListener(() => {
                this.dpr = window.devicePixelRatio || 1;
                this.updateDeviceInfo();
                this.updateImageInfo();
            });
        });

        window.addEventListener('resize', () => {
            this.updateDeviceInfo();
        });
    }

    setupEventListeners() {
        document.getElementById('draw-1px').addEventListener('click', () => {
            this.drawPixelPerfectLine();
        });

        document.getElementById('draw-subpixel').addEventListener('click', () => {
            this.drawSubpixelLine();
        });

        document.getElementById('clear-canvas').addEventListener('click', () => {
            this.clearCanvas();
        });
    }

    setupCanvas() {
        this.canvas = document.getElementById('pixel-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width * this.dpr;
        this.canvas.height = rect.height * this.dpr;
        
        this.ctx.scale(this.dpr, this.dpr);
        
        this.canvas.style.width = rect.width + 'px';
        this.canvas.style.height = rect.height + 'px';
        
        this.drawGrid();
    }

    drawGrid() {
        const ctx = this.ctx;
        const width = this.canvas.width / this.dpr;
        const height = this.canvas.height / this.dpr;
        
        ctx.strokeStyle = '#e5e7eb';
        ctx.lineWidth = 0.5;
        
        for (let x = 0; x <= width; x += 10) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }
        
        for (let y = 0; y <= height; y += 10) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }
    }

    drawPixelPerfectLine() {
        const ctx = this.ctx;
        
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 1;
        
        ctx.beginPath();
        ctx.moveTo(50, 50.5);
        ctx.lineTo(250, 50.5);
        ctx.stroke();
        
        ctx.fillStyle = '#3b82f6';
        ctx.font = '12px Arial';
        ctx.fillText('Pixel-perfect 1px line (aligned to pixel boundary)', 50, 40);
    }

    drawSubpixelLine() {
        const ctx = this.ctx;
        
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1;
        
        ctx.beginPath();
        ctx.moveTo(50, 80);
        ctx.lineTo(250, 80);
        ctx.stroke();
        
        ctx.fillStyle = '#ef4444';
        ctx.font = '12px Arial';
        ctx.fillText('Subpixel line (may appear blurry)', 50, 70);
    }

    clearCanvas() {
        this.ctx.clearRect(0, 0, this.canvas.width / this.dpr, this.canvas.height / this.dpr);
        this.drawGrid();
    }

    updateImageInfo() {
        const img = document.getElementById('responsive-image');
        const srcDisplay = document.getElementById('current-src');
        
        img.onload = () => {
            const currentSrc = img.currentSrc || img.src;
            const srcName = this.getSrcSetDescription(currentSrc);
            srcDisplay.textContent = srcName;
        };
        
        if (img.complete) {
            const currentSrc = img.currentSrc || img.src;
            const srcName = this.getSrcSetDescription(currentSrc);
            srcDisplay.textContent = srcName;
        }
    }

    getSrcSetDescription(src) {
        if (src.includes('3x')) return '3x (Ultra HD)';
        if (src.includes('2x')) return '2x (Retina)';
        return '1x (Standard)';
    }

    logDeviceCapabilities() {
        console.group('Device Display Capabilities');
        console.log('Device Pixel Ratio:', this.dpr);
        console.log('Screen Resolution:', `${screen.width} × ${screen.height}`);
        console.log('Available Screen:', `${screen.availWidth} × ${screen.availHeight}`);
        console.log('Color Depth:', `${screen.colorDepth} bits`);
        console.log('Pixel Depth:', `${screen.pixelDepth} bits`);
        console.log('Viewport:', `${window.innerWidth} × ${window.innerHeight}`);
        console.log('Document:', `${document.documentElement.clientWidth} × ${document.documentElement.clientHeight}`);
        
        const supportedQueries = [
            '(-webkit-min-device-pixel-ratio: 1.5)',
            '(-webkit-min-device-pixel-ratio: 2)',
            '(-webkit-min-device-pixel-ratio: 3)',
            '(min-resolution: 144dpi)',
            '(min-resolution: 192dpi)',
            '(min-resolution: 288dpi)'
        ];
        
        console.group('Media Query Support');
        supportedQueries.forEach(query => {
            const matches = window.matchMedia(query).matches;
            console.log(`${query}: ${matches ? '✓' : '✗'}`);
        });
        console.groupEnd();
        
        console.groupEnd();
    }

    generateDensityReport() {
        const report = {
            devicePixelRatio: this.dpr,
            screenDimensions: {
                width: screen.width,
                height: screen.height,
                availWidth: screen.availWidth,
                availHeight: screen.availHeight
            },
            viewportDimensions: {
                width: window.innerWidth,
                height: window.innerHeight
            },
            colorInfo: {
                colorDepth: screen.colorDepth,
                pixelDepth: screen.pixelDepth
            },
            densityClass: this.getDensityClass(this.dpr),
            recommendations: this.generateRecommendations()
        };

        return report;
    }

    generateRecommendations() {
        const recommendations = [];
        
        if (this.dpr >= 2) {
            recommendations.push('Use 2x or higher resolution images for crisp display');
            recommendations.push('Consider using SVG icons for perfect scalability');
        }
        
        if (this.dpr >= 3) {
            recommendations.push('Implement 3x image variants for optimal quality');
            recommendations.push('Use CSS transforms carefully to avoid subpixel rendering');
        }
        
        if (this.dpr < 2) {
            recommendations.push('Standard resolution images are sufficient');
            recommendations.push('Focus on optimizing file sizes over ultra-high resolution');
        }
        
        return recommendations;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const demo = new DevicePixelRatioDemo();
    
    demo.logDeviceCapabilities();
    
    window.dprdemo = demo;
    
    console.log('🚀 Device Pixel Ratio Demo loaded!');
    console.log('📊 Access demo.generateDensityReport() for detailed device info');
    console.log('🎨 Try the interactive canvas and responsive image examples');
});

window.addEventListener('load', () => {
    const mediaQueryTests = [
        { query: '(-webkit-device-pixel-ratio: 1)', label: 'Standard (1x)' },
        { query: '(-webkit-device-pixel-ratio: 1.5)', label: 'High (1.5x)' },
        { query: '(-webkit-device-pixel-ratio: 2)', label: 'Retina (2x)' },
        { query: '(-webkit-device-pixel-ratio: 3)', label: 'Ultra (3x)' },
        { query: '(min-resolution: 192dpi)', label: 'High DPI (192dpi)' },
        { query: '(min-resolution: 288dpi)', label: 'Ultra DPI (288dpi)' }
    ];
    
    console.group('📱 Media Query Test Results');
    mediaQueryTests.forEach(test => {
        const matches = window.matchMedia(test.query).matches;
        console.log(`${test.label}: ${matches ? '✅ Matches' : '❌ No match'}`);
    });
    console.groupEnd();
});

if ('ResizeObserver' in window) {
    const resizeObserver = new ResizeObserver(entries => {
        for (const entry of entries) {
            if (entry.target.id === 'pixel-canvas') {
                const demo = window.dprdemo;
                if (demo) {
                    demo.setupCanvas();
                }
            }
        }
    });
    
    document.addEventListener('DOMContentLoaded', () => {
        const canvas = document.getElementById('pixel-canvas');
        if (canvas) {
            resizeObserver.observe(canvas);
        }
    });
}