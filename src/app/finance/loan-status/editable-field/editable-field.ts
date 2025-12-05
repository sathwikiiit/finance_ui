import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../services/user-service';

@Component({
  selector: 'app-editable-field',
  imports: [CommonModule,FormsModule],
  templateUrl: './editable-field.html',
  styleUrl: './editable-field.css',
})
export class EditableField {
  @Input() value!: string|undefined;
  @Input() fieldName!: string|undefined;
  @Input() appId!: string|undefined;

  @Output() updated = new EventEmitter<void>();

  editing = false;
  editValue = '';

  constructor(private userService:UserService) {}

  ngOnInit() {
    this.editValue = this.value? this.value:"";
  }

  cancel() {
    this.editing = false;
    this.editValue = this.value? this.value:""; // reset to original
  }

  save() {
    if(!this.fieldName || !this.appId){
      return
    }
    const dto = {
      fieldName: this.fieldName,
      value: this.editValue,
    };
    this.userService.modifyLoan(this.appId,dto).subscribe(
      {
        next:(val)=>{
          this.editing=false;
          this.updated.emit()
        },
        error:(e)=>{
          console.log(e)
        }
      }
    )
  }
}
