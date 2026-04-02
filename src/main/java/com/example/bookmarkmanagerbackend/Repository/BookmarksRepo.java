package com.example.bookmarkmanagerbackend.Repository;

import com.example.bookmarkmanagerbackend.Model.Bookmarks;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BookmarksRepo extends JpaRepository<Bookmarks,Long> {

}
