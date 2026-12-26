/**
 * The desktop icon grid, like Windows with "Align icons to grid" on: icons
 * sit in fixed cells. Unplaced icons fill rows left to right, then wrap,
 * matching this desktop's original layout. Icons that start on the right fill
 * columns from the top right corner instead.
 */

export type Cell = { col: number; row: number };
export type Grid = {
	cols: number;
	rows: number;
	/** Distance between columns; at least CELL_WIDTH. */
	colWidth: number;
};
export type Layout = Record<string, Cell>;

export const CELL_WIDTH = 84;
export const CELL_HEIGHT = 96;
export const GRID_PADDING = 6;
/** Width of an icon, as set in Icons.module.css. */
const ICON_WIDTH = 80;

export const cellKey = (cell: Cell) => `${cell.col}:${cell.row}`;

/**
 * How many cells fit in a desktop of the given size. Leftover width is spread
 * between the columns, so the last one sits against the right edge.
 */
export const gridFor = (width: number, height: number): Grid => {
	const usable = width - GRID_PADDING * 2;
	const cols = Math.max(1, Math.floor(usable / CELL_WIDTH));
	return {
		cols,
		rows: Math.max(
			1,
			Math.floor((height - GRID_PADDING * 2) / CELL_HEIGHT),
		),
		colWidth: cols > 1 ? (usable - ICON_WIDTH) / (cols - 1) : CELL_WIDTH,
	};
};

/** Top-left corner of a cell, relative to the desktop. */
export const cellOrigin = (cell: Cell, grid: Grid) => ({
	x: Math.round(GRID_PADDING + cell.col * grid.colWidth),
	y: GRID_PADDING + cell.row * CELL_HEIGHT,
});

const inGrid = (cell: Cell, grid: Grid) =>
	cell.col >= 0 &&
	cell.row >= 0 &&
	cell.col < grid.cols &&
	cell.row < grid.rows;

/** The cell whose origin is closest to a point, kept inside the grid. */
export const nearestCell = (x: number, y: number, grid: Grid): Cell => ({
	col: Math.min(
		grid.cols - 1,
		Math.max(0, Math.round((x - GRID_PADDING) / grid.colWidth)),
	),
	row: Math.min(
		grid.rows - 1,
		Math.max(0, Math.round((y - GRID_PADDING) / CELL_HEIGHT)),
	),
});

/** The free cell closest to `target`; `target` itself when the grid is full. */
export const nearestFreeCell = (
	target: Cell,
	occupied: Set<string>,
	grid: Grid,
): Cell => {
	let best: Cell | null = null;
	let bestDistance = Infinity;
	for (let col = 0; col < grid.cols; col++) {
		for (let row = 0; row < grid.rows; row++) {
			if (occupied.has(cellKey({ col, row }))) continue;
			const distance = (col - target.col) ** 2 + (row - target.row) ** 2;
			if (distance < bestDistance) {
				best = { col, row };
				bestDistance = distance;
			}
		}
	}
	return best ?? target;
};

/** The first free cell reading left to right, top to bottom. */
const firstFreeCell = (occupied: Set<string>, grid: Grid): Cell => {
	for (let row = 0; row < grid.rows; row++) {
		for (let col = 0; col < grid.cols; col++) {
			if (!occupied.has(cellKey({ col, row }))) return { col, row };
		}
	}
	// Grid full: stack on the last cell rather than lose the icon.
	return { col: grid.cols - 1, row: grid.rows - 1 };
};

/** The first free cell reading top to bottom, starting at the right edge. */
const firstFreeCellFromRight = (occupied: Set<string>, grid: Grid): Cell => {
	for (let col = grid.cols - 1; col >= 0; col--) {
		for (let row = 0; row < grid.rows; row++) {
			if (!occupied.has(cellKey({ col, row }))) return { col, row };
		}
	}
	return { col: grid.cols - 1, row: grid.rows - 1 };
};

/**
 * Places every icon: saved positions first (when they still fit on screen
 * and aren't taken), then `rightIds` down the right edge, then the rest in
 * the first free cells, row by row, in the order given.
 */
export const layoutIcons = (
	ids: string[],
	rightIds: string[],
	saved: Layout,
	grid: Grid,
) => {
	const layout: Layout = {};
	const occupied = new Set<string>();
	const place = (id: string, cell: Cell) => {
		layout[id] = cell;
		occupied.add(cellKey(cell));
	};

	for (const id of ids) {
		const cell = saved[id];
		if (cell && inGrid(cell, grid) && !occupied.has(cellKey(cell))) {
			place(id, cell);
		}
	}
	for (const id of rightIds) {
		if (layout[id]) continue;
		place(id, firstFreeCellFromRight(occupied, grid));
	}
	for (const id of ids) {
		if (layout[id]) continue;
		place(id, firstFreeCell(occupied, grid));
	}
	return layout;
};

/**
 * Moves a group of icons by a whole number of cells, keeping their
 * arrangement. Icons that would land outside the grid or on another icon
 * go to the nearest free cell instead. `ids` should start with the icon
 * the pointer grabbed, so it gets its exact target.
 */
export const moveIcons = (
	layout: Layout,
	ids: string[],
	delta: Cell,
	grid: Grid,
): Layout => {
	const next: Layout = { ...layout };
	const occupied = new Set(
		Object.entries(layout)
			.filter(([id]) => !ids.includes(id))
			.map(([, cell]) => cellKey(cell)),
	);
	for (const id of ids) {
		const want = {
			col: layout[id].col + delta.col,
			row: layout[id].row + delta.row,
		};
		const cell =
			inGrid(want, grid) && !occupied.has(cellKey(want))
				? want
				: nearestFreeCell(want, occupied, grid);
		next[id] = cell;
		occupied.add(cellKey(cell));
	}
	return next;
};
