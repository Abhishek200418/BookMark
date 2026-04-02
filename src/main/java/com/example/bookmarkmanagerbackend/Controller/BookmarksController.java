package com.example.bookmarkmanagerbackend.Controller;

import com.example.bookmarkmanagerbackend.Model.Bookmarks;
import com.example.bookmarkmanagerbackend.Service.BookmarksService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:4200/")
public class BookmarksController {
    @Autowired
    private BookmarksService service;
    @PostMapping("bookmarks")
    public Bookmarks AddBookmarks(@RequestBody Bookmarks bookmarks){
        return service.AddBookmarks(bookmarks);
    }
    @GetMapping("bookmarks")
    public List<Bookmarks> GetAllBookmarks(){
        return service.getAllBookmarks();
    }
    @PutMapping("bookmarks/{id}")
    public Bookmarks UpdateBookmarks(@PathVariable long id,@RequestBody Bookmarks bookmarks){
        return service.UpdateBookmark(id,bookmarks);
    }
    @DeleteMapping("bookmarks/{id}")
    public void DeleteBookmark(@PathVariable long id){
        service.DeleteBookmark(id);
    }
    @GetMapping("bookmarks/{id}")
    public Bookmarks getDetailsbyBookmarks(@PathVariable long id){
        return service.getBookmarkById(id);
    }
}
