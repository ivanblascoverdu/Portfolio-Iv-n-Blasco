'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './CustomCursor.module.css';

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const trailRef = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const pos = useRef({ x: 0, y: 0 });
    const trailPos = useRef({ x: 0, y: 0 });

    useEffect(() => {
        // Skip on touch devices
        if (typeof window !== 'undefined' && 'ontouchstart' in window) return;

        const handleMouseMove = (e: MouseEvent) => {
            pos.current = { x: e.clientX, y: e.clientY };
            if (!isVisible) setIsVisible(true);

            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            }
        };

        const handleMouseDown = () => setIsClicking(true);
        const handleMouseUp = () => setIsClicking(false);
        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        // Track interactive elements hover
        const handleElementEnter = () => setIsHovering(true);
        const handleElementLeave = () => setIsHovering(false);

        const addListeners = () => {
            const interactiveElements = document.querySelectorAll(
                'a, button, [role="button"], input, textarea, select, .card, .btn, [data-cursor-hover]'
            );
            interactiveElements.forEach((el) => {
                el.addEventListener('mouseenter', handleElementEnter);
                el.addEventListener('mouseleave', handleElementLeave);
            });
            return interactiveElements;
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mousedown', handleMouseDown);
        document.addEventListener('mouseup', handleMouseUp);
        document.documentElement.addEventListener('mouseleave', handleMouseLeave);
        document.documentElement.addEventListener('mouseenter', handleMouseEnter);

        let elements = addListeners();

        // Re-add listeners on DOM changes (for SPA navigation)
        const observer = new MutationObserver(() => {
            elements.forEach((el) => {
                el.removeEventListener('mouseenter', handleElementEnter);
                el.removeEventListener('mouseleave', handleElementLeave);
            });
            elements = addListeners();
        });
        observer.observe(document.body, { childList: true, subtree: true });

        // Animate trail with RAF
        let animId: number;
        const animateTrail = () => {
            trailPos.current.x += (pos.current.x - trailPos.current.x) * 0.15;
            trailPos.current.y += (pos.current.y - trailPos.current.y) * 0.15;

            if (trailRef.current) {
                trailRef.current.style.transform = `translate(${trailPos.current.x}px, ${trailPos.current.y}px)`;
            }
            animId = requestAnimationFrame(animateTrail);
        };
        animId = requestAnimationFrame(animateTrail);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mousedown', handleMouseDown);
            document.removeEventListener('mouseup', handleMouseUp);
            document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
            document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
            observer.disconnect();
            cancelAnimationFrame(animId);
            elements.forEach((el) => {
                el.removeEventListener('mouseenter', handleElementEnter);
                el.removeEventListener('mouseleave', handleElementLeave);
            });
        };
    }, [isVisible]);

    return (
        <>
            <div
                ref={cursorRef}
                className={`${styles.cursor} ${isVisible ? styles.visible : ''} ${isHovering ? styles.hovering : ''} ${isClicking ? styles.clicking : ''}`}
            />
            <div
                ref={trailRef}
                className={`${styles.trail} ${isVisible ? styles.visible : ''} ${isHovering ? styles.trailHovering : ''} ${isClicking ? styles.clicking : ''}`}
            />
        </>
    );
}
