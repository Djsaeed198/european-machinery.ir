import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';

/**
 * A small JSON-file collection: loaded once, then written atomically on every change.
 * Good for a single server process with a persistent disk. For several instances,
 * replace it with a real database.
 */
export class JsonStore<T extends { id: string }> {
  private items: T[];
  private readonly file: string;

  constructor(dir: string, name: string, initial: T[]) {
    mkdirSync(dir, { recursive: true });
    this.file = path.join(dir, `${name}.json`);
    // A corrupt file must stop the server: falling back to `initial` would overwrite real data.
    this.items = existsSync(this.file) ? JSON.parse(readFileSync(this.file, 'utf8')) : initial;
  }

  all(): readonly T[] {
    return this.items;
  }

  find(id: string): T | undefined {
    return this.items.find(i => i.id === id);
  }

  add(item: T): void {
    this.save([item, ...this.items]);
  }

  update(id: string, changes: Partial<T>): T | undefined {
    const current = this.find(id);
    if (!current) return undefined;
    const next = { ...current, ...changes, id };
    this.save(this.items.map(i => (i.id === id ? next : i)));
    return next;
  }

  remove(id: string): boolean {
    if (!this.find(id)) return false;
    this.save(this.items.filter(i => i.id !== id));
    return true;
  }

  private save(next: T[]): void {
    const tmp = `${this.file}.tmp`;
    writeFileSync(tmp, JSON.stringify(next, null, 2), { mode: 0o600 });
    renameSync(tmp, this.file);
    this.items = next;
  }
}
