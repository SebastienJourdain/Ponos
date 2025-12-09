import { useEffect } from 'react';

export function LoadingScreen()
{
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    return (
        <div className="absolute min-h-screen min-w-full bg-[rgb(0,0,0,0.5)] top-0 left-0">
            <div className="absolute top-[calc(50%-2.5rem)] left-[calc(50%-2.5rem)] w-20 h-20 border-4 border-fond border-t-orange rounded-full animate-spin"></div>
        </div>
    );
}