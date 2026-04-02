import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Bookmark } from '../../models/bookmark';
import { BookmarkService } from '../../services/bookmark-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-book-mark',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-book-mark.html',
  styleUrl: './add-book-mark.css',
})
export class AddBookMark implements OnInit {

constructor(private service: BookmarkService) {}

editId:number | null = null;

AddBookMrakForm = new FormGroup({
  title: new FormControl('', Validators.required),
  url: new FormControl('', Validators.required),
  category: new FormControl('', Validators.required),
  description: new FormControl('', Validators.required)
})

ngOnInit(): void {

const data = history.state.Bookmark

if(data){
  this.editId = data.id

  this.AddBookMrakForm.patchValue({
    title:data.title,
    url:data.url,
    category:data.category,
    description:data.description
  })

}

}

saveBookmark(){

const bookmark:Bookmark = {
  title:this.AddBookMrakForm.value.title ?? "",
  url:this.AddBookMrakForm.value.url ?? "",
  category:this.AddBookMrakForm.value.category ?? "",
  description:this.AddBookMrakForm.value.description ?? ""
}

if(this.editId != null){

this.service.UpdateBookmarks(this.editId,bookmark).subscribe(()=>{
  console.log("Updated")
  this.AddBookMrakForm.reset()
  this.editId=null
})

}
else{

this.service.AddBookmarks(bookmark).subscribe(()=>{
  console.log("Added")
  this.AddBookMrakForm.reset()
})

}

}

}