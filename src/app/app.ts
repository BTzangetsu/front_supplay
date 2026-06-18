import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EditorWorkspace } from "./components/editor-workspace/editor-workspace";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EditorWorkspace],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('sirh-form-builder-v2');
}
