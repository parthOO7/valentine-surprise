'use client';

import React, { useState } from 'react';

interface AppImageProps {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    className?: string;
    priority?: boolean;
    quality?: number;
    placeholder?: 'blur' | 'empty';
    blurDataURL?: string;
    fill?: boolean;
    sizes?: string;
    onClick?: () => void;
    fallbackSrc?: string;
    [key: string]: any;
}

function AppImage({
    src,
    alt,
    width,
    height,
    className = '',
    priority = false,
    quality = 75,
    placeholder = 'empty',
    blurDataURL,
    fill = false,
    sizes,
    onClick,
    fallbackSrc = '/assets/images/no_image.png',
    ...props
}: AppImageProps) {
    const [imageSrc, setImageSrc] = useState(src);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    const handleError = () => {
        if (!hasError && imageSrc !== fallbackSrc) {
            setImageSrc(fallbackSrc);
            setHasError(true);
        }
        setIsLoading(false);
    };

    const handleLoad = () => {
        setIsLoading(false);
        setHasError(false);
    };

    // Remove bg-gray-* classes and ensure proper display
    const cleanedClassName = className
        .replace(/bg-gray-\d+/g, '')
        .trim();
    
    const finalClassName = `${cleanedClassName} ${onClick ? 'cursor-pointer hover:opacity-90 transition-opacity' : ''}`.trim();

    const style: React.CSSProperties = {
        display: 'block',
        width: '100%',
        height: '100%',
    };
    if (width) style.width = `${width}px`;
    if (height) style.height = `${height}px`;

    // Use simple img tag for all cases
    return (
        <img
            src={imageSrc}
            alt={alt}
            className={finalClassName}
            onError={handleError}
            onLoad={handleLoad}
            onClick={onClick}
            style={style}
            {...props}
        />
    );
}

export default AppImage;