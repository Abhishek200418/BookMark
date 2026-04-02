package com.example.bookmarkmanagerbackend.Service;

import com.example.bookmarkmanagerbackend.Model.Bookmarks;
import com.example.bookmarkmanagerbackend.Repository.BookmarksRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookmarksService {
    @Autowired
    private BookmarksRepo repo;

    public Bookmarks AddBookmarks(Bookmarks bookmarks){
        return repo.save(bookmarks);
    }
    public List<Bookmarks> getAllBookmarks(){
        return repo.findAll();
    }
    public Bookmarks UpdateBookmark(long id,Bookmarks updateBookmarks){
        Bookmarks bookmarks=repo.findById(id).orElse(null);
        if(bookmarks!=null){
            bookmarks.setCategory(updateBookmarks.getCategory());
            bookmarks.setDescription(updateBookmarks.getDescription());
            bookmarks.setUrl(updateBookmarks.getUrl());
            bookmarks.setTitle(updateBookmarks.getTitle());
            return repo.save(bookmarks);
        }
        return null;
    }

    public void DeleteBookmark(long id){
        repo.deleteById(id);
    }

    public Bookmarks getBookmarkById(long id){
        return repo.findById(id).orElse(null);
    }
}
