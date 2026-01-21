import { useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

interface StopwatchState {
    time: number;
    isActive: boolean;
}

/**
 * Custom hook for managing stopwatch functionality with localStorage persistence
 * @param todoId - The ID of the todo to track time for
 * @returns Stopwatch controls and state
 */
export function useStopwatch(todoId: string | number) {
    const storageKey = `stopwatch-${todoId}`;
    const [storedState, setStoredState] = useLocalStorage<StopwatchState>(storageKey, {
        time: 0,
        isActive: false,
    });

    const [time, setTime] = useState(storedState.time);
    const [isActive, setIsActive] = useState(false); // Don't auto-resume on mount

    // Update localStorage when time changes
    useEffect(() => {
        setStoredState({ time, isActive });
    }, [time, isActive, setStoredState]);

    // Stopwatch interval effect
    useEffect(() => {
        let interval: ReturnType<typeof setInterval> | null = null;

        if (isActive) {
            interval = setInterval(() => {
                setTime((prevTime) => prevTime + 10);
            }, 10);
        } else if (interval) {
            clearInterval(interval);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isActive]);

    const start = useCallback(() => {
        setIsActive(true);
    }, []);

    const pause = useCallback(() => {
        setIsActive(false);
    }, []);

    const reset = useCallback(() => {
        setTime(0);
        setIsActive(false);
    }, []);

    const toggle = useCallback(() => {
        setIsActive((prev) => !prev);
    }, []);

    const formatTime = useCallback((milliseconds: number): string => {
        const minutes = Math.floor((milliseconds / 60000) % 60);
        const seconds = Math.floor((milliseconds / 1000) % 60);
        const ms = Math.floor((milliseconds / 10) % 100);
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
    }, []);

    return {
        time,
        isActive,
        start,
        pause,
        reset,
        toggle,
        formatTime,
    };
}
