import { useState, useEffect } from 'react';

const Typewriter = ({ words = [], speed = 100, deleteSpeed = 50, pauseTime = 2000, className = '' }) => {
    const [displayText, setDisplayText] = useState('');
    const [wordIndex, setWordIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        if (words.length === 0) return;

        const currentWord = words[wordIndex];
        let timeout;

        if (!isDeleting) {
            if (charIndex < currentWord.length) {
                timeout = setTimeout(() => {
                    setDisplayText(currentWord.substring(0, charIndex + 1));
                    setCharIndex(charIndex + 1);
                }, speed);
            } else {
                timeout = setTimeout(() => setIsDeleting(true), pauseTime);
            }
        } else {
            if (charIndex > 0) {
                timeout = setTimeout(() => {
                    setDisplayText(currentWord.substring(0, charIndex - 1));
                    setCharIndex(charIndex - 1);
                }, deleteSpeed);
            } else {
                setIsDeleting(false);
                setWordIndex((prev) => (prev + 1) % words.length);
            }
        }

        return () => clearTimeout(timeout);
    }, [charIndex, isDeleting, wordIndex, words, speed, deleteSpeed, pauseTime]);

    return (
        <span className={className}>
            {displayText}
            <span className="inline-block w-[2px] h-[1em] bg-[#ff003c] ml-1 animate-pulse align-middle" />
        </span>
    );
};

export default Typewriter;

