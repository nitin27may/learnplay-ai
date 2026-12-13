'use client';

import { Chessboard, type ChessboardOptions } from 'react-chessboard';
import type { Square } from '@/lib/chess/types';

interface ChessBoardProps {
  position: string;
  onPieceDrop: (sourceSquare: Square, targetSquare: Square) => boolean;
  boardOrientation?: 'white' | 'black';
  customSquareStyles?: Record<string, React.CSSProperties>;
  areDraggablePieces?: boolean;
}

export function ChessBoard({
  position,
  onPieceDrop,
  boardOrientation = 'white',
  customSquareStyles = {},
  areDraggablePieces = true,
}: ChessBoardProps) {
  const options: ChessboardOptions = {
    position,
    boardOrientation,
    squareStyles: customSquareStyles,
    allowDragging: areDraggablePieces,
    boardStyle: {
      borderRadius: '4px',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
    },
    onPieceDrop: ({ sourceSquare, targetSquare }) =>
      // targetSquare is null when the piece is dropped off the board
      targetSquare !== null && onPieceDrop(sourceSquare, targetSquare),
  };

  // v5 fills its container, so the 600px board size is set here
  return (
    <div className="w-full max-w-[600px] mx-auto">
      <Chessboard options={options} />
    </div>
  );
}
