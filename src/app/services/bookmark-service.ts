import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Bookmark } from '../models/bookmark';

@Injectable({
  providedIn: 'root',
})
export class BookmarkService {
  private Api_url="http://localhost:8080/bookmarks";
  constructor(private http:HttpClient){}
  AddBookmarks(bookmark:Bookmark):Observable<Bookmark>{
    return this.http.post<Bookmark>(this.Api_url,bookmark);
  }
  getBookmarks():Observable<Bookmark[]>{
    return this.http.get<Bookmark[]>(this.Api_url);
  }
  UpdateBookmarks(id:number,bookmark:Bookmark):Observable<Bookmark>{
    return this.http.put<Bookmark>(`${this.Api_url}/${id}`,bookmark)
  }
  DeleteBookmarks(id:number):Observable<void>{
    return  this.http.delete<void>(`${this.Api_url}/${id}`)
  }
  
}
