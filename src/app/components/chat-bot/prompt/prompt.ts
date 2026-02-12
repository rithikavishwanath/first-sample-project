import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-prompt',
  imports: [],
  templateUrl: './prompt.html',
  styleUrl: './prompt.css'
})
export class Prompt {
  @Output() sendMessage = new EventEmitter<string>()

  SendMessage(input : HTMLInputElement){
    const message = input.value.trim();

    if (!message) return;

    this.sendMessage.emit(message);
    input.value = ''
  }
}
