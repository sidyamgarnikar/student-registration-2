import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'student-registration-2';
@ViewChild('studentform') studentform !: NgForm

onsubmit(){
  if(this.studentform.invalid){
    return this.studentform.control.markAllAsTouched()
  }
  console.log(this.studentform.value);
  this.studentform.reset()
}
}
