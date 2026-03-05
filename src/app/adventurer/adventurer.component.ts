import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-adventurer',
  imports: [ReactiveFormsModule],
  templateUrl: './adventurer.component.html',
  styleUrl: './adventurer.component.css',
})
export class AdventurerComponent {

 builder = inject(FormBuilder)
 adventurerForm = this.builder.group({
  username: ['', [Validators.required, Validators.minLength(3)]],

  email: ['', [Validators.required, Validators.email]],

  level: ['', [Validators.required, Validators.min(1), Validators.max(99)]],

  password: ['', [
    Validators.required,
    Validators.minLength(8),
    Validators.pattern('^(?=.*[0-9])[a-zA-Z0-9]+$')]],
 })

 save() {

  if(this.adventurerForm.invalid){
    this.adventurerForm.markAllAsTouched()
    return
  }

  console.log("Mentés...")
  console.log(this.adventurerForm.value)

 }
}
