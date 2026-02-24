'use client';

export default function FloralDecoration({ type = 'corner', className = '' }) {
    const getDecoration = () => {
        switch (type) {
            case 'corner':
                return (
                    <svg viewBox="0 0 200 200" className={`w-full h-full ${className}`} xmlns="http://www.w3.org/2000/svg">
                        <g opacity="0.12" fill="currentColor">
                            <path d="M10,180 Q10,10 180,10 Q100,50 80,100 Q60,150 10,180 Z" />
                            <circle cx="50" cy="50" r="4" />
                            <circle cx="80" cy="30" r="3" />
                            <circle cx="30" cy="80" r="3" />
                            <path d="M20,120 Q40,100 60,120 Q40,140 20,120 Z" />
                            <path d="M120,20 Q140,40 120,60 Q100,40 120,20 Z" />
                        </g>
                    </svg>
                );

            case 'divider':
                return (
                    <svg viewBox="0 0 600 30" className={`w-full ${className}`} xmlns="http://www.w3.org/2000/svg">
                        <g opacity="0.2" fill="currentColor">
                            <line x1="0" y1="15" x2="240" y2="15" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                            <line x1="360" y1="15" x2="600" y2="15" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                            <path d="M270,15 Q285,5 300,15 Q315,25 330,15" fill="none" stroke="currentColor" strokeWidth="1" />
                            <circle cx="300" cy="15" r="2" />
                        </g>
                    </svg>
                );

            case 'hero-top':
                return (
                    <svg viewBox="0 0 300 300" className={`w-full h-full ${className}`} xmlns="http://www.w3.org/2000/svg">
                        <g opacity="0.08" fill="currentColor">
                            <path d="M150,30 Q200,80 150,130 Q100,80 150,30 Z" />
                            <path d="M100,80 Q150,60 200,80 Q150,100 100,80 Z" />
                            <circle cx="150" cy="80" r="5" />
                            <path d="M120,140 Q135,120 150,140 Q165,120 180,140" fill="none" stroke="currentColor" strokeWidth="1" />
                            <circle cx="150" cy="160" r="3" />
                        </g>
                    </svg>
                );

            default:
                return null;
        }
    };

    return (
        <div className={`pointer-events-none select-none`}>
            {getDecoration()}
        </div>
    );
}
