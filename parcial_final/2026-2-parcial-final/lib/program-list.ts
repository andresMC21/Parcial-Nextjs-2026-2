type Searchable = {
    name: string;
    code: string;
}

export function filterPrograms<T extends Searchable>(programs: T[], term = ""): T[] {
    const value = term.trim().toLowerCase();
    if (!value) return programs;
    return programs.filter((program) =>
        [program.name, program.code]
            .some((field) =>
                field.toLowerCase().includes(value)))
}

export function paginate<T>(programs: T[], page: number, pageSize: number) {
    const totalPages: number = Math.max(1, Math.ceil(programs.length / pageSize));
    const current: number = Math.min(Math.max(1, page), totalPages);
    const start: number = (current - 1) * pageSize;
    return {
        programs: programs.slice(
            start, start + pageSize),
        current,
        totalPages,
        total: programs.length
    }
}

export function getPageNumbers(current: number, total: number): (number | "...")[] {
    if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
    const pages = [... new Set([1, current - 1, current, current + 1, total])]
        .filter((page) => page >= 1 && page <= total)
        .sort((a, b) => a - b);
    return pages.flatMap((page, i): (number | "...")[] =>
        i > 0 && pages[i - 1] > 1 ? ["...", page] : [page]);
}