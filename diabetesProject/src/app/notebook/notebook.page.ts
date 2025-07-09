import { Component, OnInit } from '@angular/core';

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


ngOnInit() {
  const stored = localStorage.getItem('user_notes');
  this.notes = stored ? JSON.parse(stored) : [];
}

addNote() {
  if (!this.noteInput.trim()) return;

  const now = new Date();
  const tarih = now.toISOString(); // ISO format (örnek: "2025-07-09T06:10:00.000Z")

  this.notes.unshift({
    text: this.noteInput,
    createdAt: tarih,
    editing: false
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
  localStorage.setItem('user_notes', JSON.stringify(this.notes));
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