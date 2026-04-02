import { Component, OnInit } from '@angular/core';
import { BookmarkService } from '../../services/bookmark-service';
import { Bookmark } from '../../models/bookmark';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bookmark-card',
  imports: [FormsModule,CommonModule],
  templateUrl: './bookmark-card.html',
  styleUrl: './bookmark-card.css',
})
export class BookmarkCard implements OnInit {

constructor(private service: BookmarkService) {}

search:string = "";
Bookmarks:Bookmark[] = [];

ngOnInit(): void {
  this.getDetails();
}

getDetails(){
  this.service.getBookmarks().subscribe((data)=>{
    this.Bookmarks = data;
  })
}

filterdata(){
  return this.Bookmarks.filter(mark =>
    mark.category.toLowerCase().includes(this.search.toLowerCase()) ||
    mark.description.toLowerCase().includes(this.search.toLowerCase()) ||
    mark.title.toLowerCase().includes(this.search.toLowerCase())
  )
}

}