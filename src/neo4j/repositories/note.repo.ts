import { getSession } from "../db";
import { Note } from "../types/note";

export class NoteRepository {
  async createNote(title: string, textContent: string): Promise<Note> {
    const session = getSession();

    try {
      const result = await session.executeWrite((tx) =>
        tx.run(
          `
          CREATE (n:Note {
            id: randomUUID(),
            title: $title,
            textContent: $textContent
          })
          RETURN n
          `,
          { title, textContent }
        )
      );

      if (result.records.length === 0) {
        throw new Error("Failed to create note");
      }

      return result.records[0].get("n").properties as Note;
    } catch (error) {
      console.error("Could not create note => ", error);
      throw error;
    } finally {
      await session.close();
    }
  }

  async getAllNotes(): Promise<Note[]> {
    const session = getSession();

    try {
      const result = await session.executeRead((tx) =>
        tx.run(`
          MATCH (n:Note)
          RETURN n
        `)
      );

      return result.records.map(
        (record) => record.get("n").properties as Note
      );
    } catch (error) {
      console.error("Could not get Notes => ", error);
      throw error;
    } finally {
      await session.close();
    }
  }
}