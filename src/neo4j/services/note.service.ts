import { NoteRepository } from "../repositories/note.repo";
import { Note } from "../types/note";

export class NoteService {
    private repo: NoteRepository;

    constructor() {
        this.repo = new NoteRepository();
    }

    async createNote(title: string, textContent: string){
        if (!title || !textContent){
            throw new Error(`Note needs to have a title and a textContent`);
        }

        const normalized = {
            title: title.trim(),
            textContent: textContent.trim(),
        };

        return this.repo.createNote(normalized.title, normalized.textContent);
    }

    async listNotes(): Promise<Note[]>{
        return this.repo.getAllNotes();
    }
}