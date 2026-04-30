import driver from "./neo4j/db";
import { NoteService } from "./neo4j/services/note.service";

async function main() {
    const service = new NoteService();

    try {
        console.log("Creating note....");
        const note = await service.createNote("New Note", "Cricket is the best sport in India");
        console.log("Created: ", note);

        console.log("\nFetching all notes");
        const notes = await service.listNotes();
        console.log("Notes: ", notes);
    } catch (error) {
        console.error("Error: ", error);
    } finally {
        await driver.close();
    }
}

main();