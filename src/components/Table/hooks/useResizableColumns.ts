import { useState, useRef, useCallback } from 'react';

const MIN_COLUMN_WIDTH = 50;

export const useResizableColumns = (columnCount: number) => {
    const [columnWidths, setColumnWidths] = useState<number[]>(
        Array(columnCount).fill(150)
    );

    const startXRef = useRef<number>(0);
    const startWidthRef = useRef<number>(0);
    const currentColRef = useRef<number | null>(null);

    const onMouseMove = useCallback((e: MouseEvent) => {
        if (currentColRef.current === null) return;

        const diff = e.clientX - startXRef.current;
        const newWidth = Math.max(
            MIN_COLUMN_WIDTH,
            startWidthRef.current + diff
        );

        setColumnWidths(prev => {
            const updated = [...prev];
            updated[currentColRef.current!] = newWidth;
            return updated;
        });
    }, []);

    const onMouseUp = useCallback(() => {
        currentColRef.current = null;
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
    }, [onMouseMove]);

    const startResize = (index: number, e: React.MouseEvent) => {
        startXRef.current = e.clientX;
        startWidthRef.current = columnWidths[index];
        currentColRef.current = index;

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    };

    return {
        columnWidths,
        startResize
    };
};