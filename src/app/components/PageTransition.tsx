import { ReactNode } from 'react';
import { useLocation } from 'react-router';

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
  animation?: 'fade' | 'slide-bottom' | 'slide-top' | 'slide-left' | 'slide-right' | 'scale';
}

export default function PageTransition({ 
  children, 
  className = '',
  animation = 'fade' 
}: PageTransitionProps) {
  const location = useLocation();

  const getAnimationClass = () => {
    switch (animation) {
      case 'fade':
        return 'animate-page-fade';
      case 'slide-bottom':
        return 'animate-slide-in-bottom';
      case 'slide-top':
        return 'animate-slide-in-top';
      case 'slide-left':
        return 'animate-slide-in-left';
      case 'slide-right':
        return 'animate-slide-in-right';
      case 'scale':
        return 'animate-scale-in';
      default:
        return 'animate-page-fade';
    }
  };

  return (
    <div 
      key={location.pathname} 
      className={`${getAnimationClass()} ${className}`}
    >
      {children}
    </div>
  );
}
