import { Component, OnInit } from '@angular/core';
import { UserService } from '../service/user.service';

@Component({
  selector: 'app-notebook',
  templateUrl: './notebook.page.html',
  styleUrls: ['./notebook.page.scss'],
  standalone: false,
})
export class NotebookPage implements OnInit {
noteInput: string = '';
notes: any[] = [];
showInput: boolean = false;
searchTerm: string = '';
filterType: string = 'all';


constructor(private userService: UserService) {}

ngOnInit() {
  const key = this.getNotesKey();
  const stored = localStorage.getItem(key);
  this.notes = stored ? JSON.parse(stored) : [];
}

addNote() {
  if (!this.noteInput.trim()) return;

  const now = new Date();
  const tarih = now.toISOString(); // ISO format (örnek: "2025-07-09T06:10:00.000Z")

  const userId = this.userService.getCurrentUserId();
  this.notes.unshift({
    text: this.noteInput,
    createdAt: tarih,
    editing: false,
    userId
  });

  this.noteInput = '';
  this.showInput = false;
  this.saveNotes();
}


deleteNote(index: number) {
  this.notes.splice(index, 1);
  this.saveNotes();
}

toggleEdit(index: number) {
  const note = this.notes[index];
  note.editing = !note.editing;
  if (!note.editing) this.saveNotes();
}

saveNotes() {
  const key = this.getNotesKey();
  localStorage.setItem(key, JSON.stringify(this.notes.filter(n => n.userId === this.userService.getCurrentUserId())));
}

private getNotesKey(): string {
  return `user_notes_${this.userService.getCurrentUserId()}`;
}

get filteredNotes() {
  const search = this.searchTerm.toLowerCase();
  const now = new Date();

  return this.notes.filter(note => {
    const matchesSearch = note.text.toLowerCase().includes(search);
    const noteDate = note.createdAt ? new Date(note.createdAt) : null;
    if (!noteDate || isNaN(noteDate.getTime())) return false;

    // Bugün filtresi
    if (this.filterType === 'today') {
      return matchesSearch && noteDate.toDateString() === now.toDateString();
    }

    // Bu hafta filtresi
    if (this.filterType === 'week') {
      const startOfWeek = new Date();
      startOfWeek.setDate(now.getDate() - now.getDay());
      startOfWeek.setHours(0, 0, 0, 0);

      return matchesSearch && noteDate >= startOfWeek && noteDate <= now;
    }

    // Tüm notlar
    return matchesSearch;
  });
}


}