import { Component, OnInit } from '@angular/core';
import { BookmarkService } from '../../services/bookmark-service';
import { Bookmark } from '../../models/bookmark';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NgModel } from '@angular/forms';
@Component({
  selector: 'app-bookmark-list',
  imports: [CommonModule],
  templateUrl: './bookmark-list.html',
  styleUrl: './bookmark-list.css',
})
export class BookmarkList implements OnInit{
  constructor(private service:BookmarkService,private router: Router){}
  Bookmarks:Bookmark[]=[]
  ngOnInit(): void {
    this.getDetails()
  }

  getDetails(){
    this.service.getBookmarks().subscribe((data)=>
    this.Bookmarks=data)
  }
  deletedetails(id:number){
    this.service.DeleteBookmarks(id).subscribe(()=>{
      this.ngOnInit();
    })
  }


  Download(){
    this.service.getBookmarks().subscribe((data)=>{
      const header=Object.keys(data[0]).join(",")
      const rows=data.map(obj=>Object.values(obj).join(","))
      const csv=[header,...rows].join("\n")
      const blob=new Blob([csv],{type:"text/csv"})
      const url=window.URL.createObjectURL(blob)
      const a=document.createElement('a')
      a.href=url
      a.download="Bookmarks.csv"
      a.click();
    })

  }


  updatedetails(bookmark:Bookmark){
    this.router.navigate(['/addbookmark'],{
      state:{ Bookmark:bookmark }
    })
  }
}
